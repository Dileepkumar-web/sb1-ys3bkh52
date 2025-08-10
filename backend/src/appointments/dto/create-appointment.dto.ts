import { IsString, IsNotEmpty, IsDateString, IsNumber, IsOptional, IsIn, IsUUID } from 'class-validator';

export class CreateAppointmentDto {
  @IsDateString()
  @IsNotEmpty()
  dateTime: string;

  @IsNumber()
  @IsOptional()
  duration?: number;

  @IsString()
  @IsOptional()
  @IsIn(['booked', 'confirmed', 'completed', 'cancelled'])
  status?: string;

  @IsString()
  @IsOptional()
  @IsIn(['consultation', 'follow-up', 'emergency'])
  type?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsUUID()
  @IsNotEmpty()
  patientId: string;

  @IsUUID()
  @IsNotEmpty()
  doctorId: string;
}