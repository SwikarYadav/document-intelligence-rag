import { OnModuleInit } from '@nestjs/common';
import axios from 'axios';

export class DemoService implements OnModuleInit {

  async onModuleInit() {
    await this.testGroq();
  }

  async testGroq() {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: "Say hello in one line" }
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`, // ⚠️ check this
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Groq Response:", response.data.choices[0].message.content);
    console.log("hello");
    
  }
}