import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class GeminiService {
  private embeddingCache = new Map<string, number[]>();

  constructor(private configService: ConfigService) {}

  // ✅ GEMINI API KEY (for embeddings)
  private get geminiApiKey(): string {
    const key = this.configService.get<string>('GEMINI_API_KEY');
    if (!key) {
      throw new Error('GEMINI_API_KEY is not defined');
    }
    return key;
  }

  // ✅ GROQ API KEY (for chat)
  private get groqApiKey(): string {
    const key = this.configService.get<string>('GROQ_API_KEY');
    if (!key) {
      throw new Error('GROQ_API_KEY is not defined');
    }
    return key;
  }

  // 🔥 EMBEDDING WITH CACHE (Gemini)
  async generateEmbedding(text: string): Promise<number[]> {
    if (this.embeddingCache.has(text)) {
      console.log('✅ Using cached embedding');
      return this.embeddingCache.get(text)!;
    }

    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${this.geminiApiKey}`,
        {
          content: {
            parts: [{ text }],
          },
        },
      );

      const embedding = response.data.embedding.values;

      // ✅ Store in cache
      this.embeddingCache.set(text, embedding);

      return embedding;
    } catch (error: any) {
      console.error('❌ Embedding Error:', error.response?.data || error.message);
      throw new Error('Failed to generate embedding');
    }
  }

  async generateAnswer(
    question: string,
    context?: string,
  ): Promise<string> {
    let finalPrompt = question;

    if (context) {
      finalPrompt = `
Answer using ONLY the context.

If the question is casual (like hello, hi), respond normally.

If answer exists:
- Give clear answer
- Provide steps if available and explain it in simple terms as possible
- Do NOT include phrases like:
  "based on", "assumes", "FAQ", "context", "system"

If not:
- Say "I do not have enough information about <topic>"

Context:
${context}

Question:
${question}
`;
    }

    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: 'llama-3.1-8b-instant',

          temperature: 0.5,
          messages: [
            {
              role: 'user',
              content: finalPrompt,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${this.groqApiKey}`,
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('📊 Token Usage:', response.data.usage);

      return response.data.choices[0].message.content;
    } catch (error: any) {
      console.error('❌ Groq Error:', error.response?.data || error.message);
      throw new Error('Failed to generate answer');
    }
  }
}