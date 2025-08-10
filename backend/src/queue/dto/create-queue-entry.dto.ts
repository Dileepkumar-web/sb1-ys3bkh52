import { IsString, IsNotEmpty, IsOptional, IsIn, IsUUID } from 'class-validator';

export class CreateQueueEntryDto {
  @IsString()
  @IsOptional()
  @IsIn(['waiting', 'with-doctor', 'completed'])
  status?: string;

  @IsString()
  @IsOptional()
  @IsIn(['normal', 'urgent'])
  priority?: string;

  @IsUUID()
  @IsNotEmpty()
  patientId: string;

  @IsUUID()
  @IsOptional()
  doctorId?: string;
}