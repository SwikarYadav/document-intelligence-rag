import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ChatbotController } from './chatbot.controller';
import { ChatbotService } from './chatbot.service';

import { PdfService } from './service/pdf.service';
import { EmbeddingService } from './service/embedding.service';
import { GeminiService } from './service/gemini.service';
// import { RagService } from './service/rag.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([]), // ✅ REQUIRED even if empty
  ],
  controllers: [ChatbotController],
  providers: [
    ChatbotService,
    PdfService,
    EmbeddingService,
    GeminiService,
    // RagService,
  ],
})
export class ChatbotModule {}