// Mock API for demo purposes - replace with real API calls
import { mockDoctors, mockQueue, mockAppointments } from './mockData';
import type { Doctor, Patient, QueueEntry, Appointment } from './types'
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Authentication
export const authAPI = {
  async login(username: string, password: string) {
    // For demo purposes, using simple auth
    if (username === 'frontdesk' && password === 'clinic2024') {
      return {
        success: true,
        user: { id: '1', username: 'frontdesk', name: 'Front Desk Staff', role: 'staff' },
        token: 'demo-jwt-token'
      }
    }
    throw new Error('Invalid credentials')
  }
}

// Doctors API
export const doctorsAPI = {
  async getAll(): Promise<Doctor[]> {
    // Mock implementation - replace with real API
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockDoctors), 500)
    })
  },

  async create(doctor: Omit<Doctor, 'id' | 'created_at' | 'updated_at'>): Promise<Doctor> {
    // Mock implementation
    const newDoctor: Doctor = {
      ...doctor,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(newDoctor), 500)
    })
  },

  async update(id: string, doctor: Partial<Doctor>): Promise<Doctor> {
    // Mock implementation
    const existingDoctor = mockDoctors.find(d => d.id === id)
    if (!existingDoctor) throw new Error('Doctor not found')
    
    const updatedDoctor = { ...existingDoctor, ...doctor, updatedAt: new Date().toISOString() }
    return new Promise((resolve) => {
      setTimeout(() => resolve(updatedDoctor), 500)
    })
  },

  async delete(id: string): Promise<void> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 500)
    })
  },

  async updateStatus(id: string, status: Doctor['status']): Promise<Doctor> {
    // Mock implementation
    const existingDoctor = mockDoctors.find(d => d.id === id)
    if (!existingDoctor) throw new Error('Doctor not found')
    
    const updatedDoctor = { ...existingDoctor, status, updatedAt: new Date().toISOString() }
    return new Promise((resolve) => {
      setTimeout(() => resolve(updatedDoctor), 500)
    })
  }
}

// Patients API
export const patientsAPI = {
  async create(patient: Omit<Patient, 'id' | 'created_at' | 'updated_at'>): Promise<Patient> {
    // Mock implementation
    const newPatient: Patient = {
      ...patient,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(newPatient), 500)
    })
  }
}

// Queue API
export const queueAPI = {
  async getAll(): Promise<QueueEntry[]> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockQueue), 500)
    })
  },

  async create(entry: {
    patient: Omit<Patient, 'id' | 'created_at' | 'updated_at'>
    doctorId?: string
    priority?: 'normal' | 'urgent'
  }): Promise<QueueEntry> {
    // Mock implementation
    const newQueueEntry: QueueEntry = {
      id: Date.now().toString(),
      queueNumber: mockQueue.length + 1,
      patient: {
        ...entry.patient,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      status: 'waiting',
      priority: entry.priority || 'normal',
      createdAt: new Date().toISOString(),
      doctorId: entry.doctorId || null,
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(newQueueEntry), 500)
    })
  },

  async updateStatus(id: string, status: QueueEntry['status']): Promise<QueueEntry> {
    // Mock implementation
    const existingEntry = mockQueue.find(q => q.id === id)
    if (!existingEntry) throw new Error('Queue entry not found')
    
    const updatedEntry = { ...existingEntry, status }
    return new Promise((resolve) => {
      setTimeout(() => resolve(updatedEntry), 500)
    })
  },

  async delete(id: string): Promise<void> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 500)
    })
  }
}

// Appointments API
export const appointmentsAPI = {
  async getAll(): Promise<Appointment[]> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAppointments), 500)
    })
  },

  async create(appointment: {
    patient: Omit<Patient, 'id' | 'created_at' | 'updated_at'>
    doctorId: string
    dateTime: string
    duration?: number
    type?: 'consultation' | 'follow-up' | 'emergency'
    notes?: string
  }): Promise<Appointment> {
    // Mock implementation
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patient: {
        ...appointment.patient,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      doctorId: appointment.doctorId,
      dateTime: appointment.dateTime,
      duration: appointment.duration || 30,
      status: 'booked',
      type: appointment.type || 'consultation',
      notes: appointment.notes || '',
      createdAt: new Date().toISOString(),
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(newAppointment), 500)
    })
  },

  async updateStatus(id: string, status: Appointment['status']): Promise<Appointment> {
    // Mock implementation
    const existingAppointment = mockAppointments.find(a => a.id === id)
    if (!existingAppointment) throw new Error('Appointment not found')
    
    const updatedAppointment = { ...existingAppointment, status }
    return new Promise((resolve) => {
      setTimeout(() => resolve(updatedAppointment), 500)
    })
  }
}