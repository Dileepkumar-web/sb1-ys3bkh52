import { PartialType } from '@nestjs/mapped-types';
import { CreateQueueEntryDto } from './create-queue-entry.dto';

export class UpdateQueueEntryDto extends PartialType(CreateQueueEntryDto) {}