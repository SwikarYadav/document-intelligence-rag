import { PartialType } from '@nestjs/mapped-types';
import { CreateChatbotDto } from './ask-question.dto';

export class UpdateChatbotDto extends PartialType(CreateChatbotDto) {}
