import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntry } from './entities/queue-entry.entity';
import { CreateQueueEntryDto } from './dto/create-queue-entry.dto';
import { UpdateQueueEntryDto } from './dto/update-queue-entry.dto';
import { PatientsService } from '../patients/patients.service';
import { DoctorsService } from '../doctors/doctors.service';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntry)
    private queueRepository: Repository<QueueEntry>,
    private patientsService: PatientsService,
    private doctorsService: DoctorsService,
  ) {}

  async create(createQueueEntryDto: CreateQueueEntryDto): Promise<QueueEntry> {
    // Get the next queue number
    const lastEntry = await this.queueRepository.findOne({
      order: { queueNumber: 'DESC' },
    });
    const queueNumber = lastEntry ? lastEntry.queueNumber + 1 : 1;

    // Create or get patient
    const patient = await this.patientsService.findOne(createQueueEntryDto.patientId);
    
    // Get doctor if specified
    let doctor = null;
    if (createQueueEntryDto.doctorId) {
      doctor = await this.doctorsService.findOne(createQueueEntryDto.doctorId);
    }

    const queueEntry = this.queueRepository.create({
      ...createQueueEntryDto,
      queueNumber,
      patient,
      doctor,
    });

    return await this.queueRepository.save(queueEntry);
  }

  async findAll(): Promise<QueueEntry[]> {
    return await this.queueRepository.find({
      relations: ['patient', 'doctor'],
      order: { 
        priority: 'DESC', // urgent first
        queueNumber: 'ASC' 
      },
    });
  }

  async findOne(id: string): Promise<QueueEntry> {
    const queueEntry = await this.queueRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
    
    if (!queueEntry) {
      throw new NotFoundException(`Queue entry with ID ${id} not found`);
    }
    return queueEntry;
  }

  async update(id: string, updateQueueEntryDto: UpdateQueueEntryDto): Promise<QueueEntry> {
    await this.findOne(id);
    await this.queueRepository.update(id, updateQueueEntryDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const queueEntry = await this.findOne(id);
    await this.queueRepository.remove(queueEntry);
  }

  async updateStatus(id: string, status: string): Promise<QueueEntry> {
    await this.findOne(id);
    await this.queueRepository.update(id, { status });
    return this.findOne(id);
  }
}