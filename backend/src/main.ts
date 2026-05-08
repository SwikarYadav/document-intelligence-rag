import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
 const app = await NestFactory.create(AppModule);


 app.enableCors({
  origin: true, // allow ALL origins (for now)
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  allowedHeaders: '*',
  credentials: true,
});

await app.listen(7272, '0.0.0.0');
}
bootstrap();
