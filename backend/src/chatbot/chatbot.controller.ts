import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
  Body,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ChatbotService } from './chatbot.service';

@Controller('chatbot')
export class ChatbotController {
  constructor(private chatbotService: ChatbotService) {}

  // ✅ Upload API (FIXED)
  @Post('upload')
  @UseInterceptors(FilesInterceptor('files'))
  async uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    for (const file of files) {
      await this.chatbotService.processFile(file); // ✅ IMPORTANT
    }

    return { message: 'Files uploaded successfully' };
  }

  // ✅ Ask API (your existing one)
  @Post('ask')
  async ask(@Body() body: { question: string }) {
    return this.chatbotService.askQuestion(body.question);
  }
}