export interface Doctor {
  id: string
  name: string
  specialization: string
  gender: string
  location: string
  availability?: string
  status: 'available' | 'busy' | 'break' | 'emergency'
  createdAt?: string
  updatedAt?: string
}

export interface Patient {
  id: string
  name: string
  age: number
  gender: string
  phone: string
  email?: string
  address?: string
  complaint?: string
  preferredDoctor?: string | null
  createdAt?: string
  updatedAt?: string
  isUrgent?: boolean
}

export interface QueueEntry {
  id: string
  queueNumber: number
  patient: Patient
  status: 'waiting' | 'with-doctor' | 'completed'
  priority: 'normal' | 'urgent'
  createdAt: string
  doctorId?: string | null
}

export interface Appointment {
  id: string
  patient: Patient
  doctorId: string
  dateTime: string
  duration: number // in minutes
  status: 'booked' | 'confirmed' | 'completed' | 'cancelled'
  type: 'consultation' | 'follow-up' | 'emergency'
  notes?: string
  createdAt: string
}

export interface User {
  id: string
  username: string
  name: string
  role: 'staff' | 'admin'
}