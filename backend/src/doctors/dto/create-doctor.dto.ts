import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  specialization: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Male', 'Female'])
  gender: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsString()
  @IsOptional()
  availability?: string;

  @IsString()
  @IsOptional()
  @IsIn(['available', 'busy', 'break', 'emergency'])
  status?: string;
}