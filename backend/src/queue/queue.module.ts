import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QueueService } from './queue.service';
import { QueueController } from './queue.controller';
import { QueueEntry } from './entities/queue-entry.entity';
import { PatientsModule } from '../patients/patients.module';
import { DoctorsModule } from '../doctors/doctors.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([QueueEntry]),
    PatientsModule,
    DoctorsModule,
  ],
  controllers: [QueueController],
  providers: [QueueService],
})
export class QueueModule {}