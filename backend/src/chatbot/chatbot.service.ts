import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { PdfService } from './service/pdf.service';
import { EmbeddingService } from './service/embedding.service';
import * as XLSX from 'xlsx';
import * as ExcelJS from 'exceljs';
import { GeminiService } from './service/gemini.service';

@Injectable()
export class ChatbotService {
  constructor(
  private pdfService: PdfService,
  private embeddingService: EmbeddingService,
  private geminiService: GeminiService, 
  private dataSource: DataSource,
) {}

  
  async processFile(file: Express.Multer.File) {
    const mimetype = file.mimetype;

    if (mimetype === 'application/pdf') {
      return this.processPdf(file.buffer, file.originalname);
    }

    if (
      mimetype ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ) {
      return this.processExcel(file.buffer, file.originalname);
    }

    throw new Error('Unsupported file type');
  }

  
  async processPdf(fileBuffer: Buffer, fileName: string) {
    // 1. Save document
    const doc = await this.dataSource.query(
      `INSERT INTO documents (file_name, type) VALUES ($1, 'pdf') RETURNING id`,
      [fileName],
    );

    const documentId = doc[0].id;

    // 2. Extract text
    const text = await this.pdfService.extractText(fileBuffer);

    // 3. Chunking
    const chunks = this.chunkText(text);

    // 4. Generate embeddings
    const embeddings = await this.embeddingService.createEmbeddings(chunks);

    // 5. Store chunks
    for (const item of embeddings) { 
      await this.dataSource.query(
        `INSERT INTO document_chunks (document_id, content, embedding)
         VALUES ($1, $2, $3::vector)`,
        [documentId, item.content, `[${item.embedding.join(',')}]`],
      );
    }

    return { message: 'PDF processed successfully' };
  }

  // =========================
  // 🔹 EXCEL PROCESSING
  // =========================
  async processExcel(fileBuffer: Buffer, fileName: string) {
    // 1. Save document
    const doc = await this.dataSource.query(
      `INSERT INTO documents (file_name, type) VALUES ($1, 'excel') RETURNING id`,
      [fileName],
    );

    const documentId = doc[0].id;

    // 2. Read Excel
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  if (!row || !row[0]) continue;

  const text = String(row[0]).trim();

  const embedding = await this.embeddingService.createEmbedding(text);

  await this.dataSource.query(
    `INSERT INTO navigation_data (document_id, full_path, embedding)
     VALUES ($1, $2, $3::vector)`,
    [documentId, text, `[${embedding.join(',')}]`],
  );

  // ✅ prevent rate limit
  await new Promise((res) => setTimeout(res, 150));
}

    return { message: 'Excel processed successfully' };
  }

  // =========================
  // 🔹 QUESTION ANSWERING (RAG)
  // =========================
async askQuestion(question: string) {
  // ✅ Only ONE embedding call here
  const queryEmbedding = await this.embeddingService.createEmbedding(question);

  const vector = `[${queryEmbedding.join(',')}]`;

  // ✅ DB search (no API call)
  const faqResults = await this.dataSource.query(
    `SELECT content
     FROM document_chunks
     ORDER BY embedding <-> $1
     LIMIT 3`,
    [vector], 
  );

  const navResults = await this.dataSource.query(
    `SELECT full_path
     FROM navigation_data
     ORDER BY embedding <-> $1
     LIMIT 2`,
    [vector],
  );

  const context = `
Navigation:
${navResults.map((r: any) => r.full_path).join('\n')}

FAQ:
${faqResults.map((r: any) => r.content).join('\n')}
`;

  // ✅ CLEAN CALL
  const answer = await this.geminiService.generateAnswer(question, context);

  return { answer };
}

  // =========================
  // 🔹 TEXT CHUNKING
  // =========================
  private chunkText(text: string, chunkSize = 500): string[] {
    const chunks: string[] = [];

    for (let i = 0; i < text.length; i += chunkSize) {
      chunks.push(text.slice(i, i + chunkSize));
    }

    return chunks;
  }
}