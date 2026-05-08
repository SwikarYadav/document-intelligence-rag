// import { Injectable } from '@nestjs/common';
// import { GeminiService } from './gemini.service';
// import { DataSource } from 'typeorm';

// @Injectable()
// export class RagService {
//   constructor(
//     private geminiService: GeminiService,
//     private dataSource: DataSource,
//   ) {}

//   async askQuestion(question: string) {
//     // 1. Convert question → embedding
//     const queryEmbedding = await this.geminiService.generateEmbedding(question);
//     const vector = `[${queryEmbedding.join(',')}]`;

//     // 2. 🔥 Search FAQ (PDF chunks)
//     const faqResults = await this.dataSource.query(
//       `SELECT content 
//        FROM document_chunks
//        ORDER BY embedding <-> $1
//        LIMIT 3`,
//       [vector],
//     );

//     // 3. 🔥 Search Navigation (Excel)
//     const navResults = await this.dataSource.query(
//       `SELECT full_path 
//        FROM navigation_data
//        ORDER BY embedding <-> $1
//        LIMIT 2`,
//       [vector],
//     );

//     // 4. Combine context
//     const context = `
// Navigation Paths:
// ${navResults.map((r: any) => r.full_path).join('\n')}

// FAQ Data:
// ${faqResults.map((r: any) => r.content).join('\n')}
// `;

//     // 5. Strong prompt (VERY IMPORTANT)
//     const prompt = `
// You are a banking software assistant.

// RULES:
// - If question is about navigation (where/how to go), use Navigation Paths.
// - If question is explanatory, use FAQ Data.
// - Do NOT hallucinate.
// - If answer is not found, say: "I don't know based on provided data."

// Context:
// ${context}

// Question:
// ${question}
// `;

//     // 6. Generate answer
//     const answer = await this.geminiService.generateAnswer(question, context);

//     return { answer };
//   }
// }