import { Injectable } from '@nestjs/common';
import { GeminiService } from './gemini.service';

@Injectable()
export class EmbeddingService {
  constructor(
    private geminiService: GeminiService,
  ) {}

  // ✅ EXISTING (keep as it is)
  async createEmbeddings(chunks: string[]) {
    const results: { content: string; embedding: number[] }[] = [];

    for (const chunk of chunks) {
      const embedding = await this.geminiService.generateEmbedding(chunk);

      results.push({
        content: chunk,
        embedding,
      });
    }

    return results;
  }

  // 🔥 ADD THIS (VERY IMPORTANT)
  async createEmbedding(text: string): Promise<number[]> {
    const embedding = await this.geminiService.generateEmbedding(text);
    return embedding;
  }
}