import { Injectable } from '@nestjs/common';

// ✅ IMPORTANT: handle default export properly
const pdfParse = require('pdf-parse');

@Injectable()
export class PdfService {
  async extractText(file: Buffer): Promise<string> {
    try {
      // 🔥 KEY FIX
      const parser = pdfParse.default || pdfParse;

      const data = await parser(file);

      console.log("PDF TEXT:", data.text);

      return data.text;
    } catch (error) {
      console.error('PDF Parse Error:', error);
      throw new Error('Failed to extract PDF text');
    }
  }
}