import type { Doctor, QueueEntry, Appointment } from './types'

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    specialization: 'General Medicine',
    gender: 'Female',
    location: 'Room 101',
    availability: 'Mon-Fri 9:00-17:00',
    status: 'available',
  },
  {
    id: '2',
    name: 'Michael Chen',
    specialization: 'Cardiology',
    gender: 'Male',
    location: 'Room 102',
    availability: 'Mon-Wed-Fri 10:00-16:00',
    status: 'busy',
  },
  {
    id: '3',
    name: 'Emily Davis',
    specialization: 'Dermatology',
    gender: 'Female',
    location: 'Room 103',
    availability: 'Tue-Thu 9:00-15:00',
    status: 'available',
  },
  {
    id: '4',
    name: 'Robert Wilson',
    specialization: 'Orthopedics',
    gender: 'Male',
    location: 'Room 201',
    availability: 'Mon-Fri 8:00-16:00',
    status: 'break',
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    specialization: 'Pediatrics',
    gender: 'Female',
    location: 'Room 202',
    availability: 'Mon-Fri 9:00-17:00',
    status: 'emergency',
  },
  {
    id: '6',
    name: 'David Rodriguez',
    specialization: 'Neurology',
    gender: 'Male',
    location: 'Room 203',
    availability: 'Mon-Wed-Fri 11:00-18:00',
    status: 'available',
  },
]

export const mockQueue: QueueEntry[] = [
  {
    id: '1',
    queueNumber: 1,
    patient: {
      id: '1',
      name: 'John Smith',
      age: 45,
      gender: 'Male',
      phone: '+1-555-0101',
      complaint: 'Chest pain and difficulty breathing',
      isUrgent: true,
    },
    status: 'waiting',
    priority: 'urgent',
    createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
    doctorId: '2', // Cardiology
  },
  {
    id: '2',
    queueNumber: 2,
    patient: {
      id: '2',
      name: 'Maria Garcia',
      age: 32,
      gender: 'Female',
      phone: '+1-555-0102',
      complaint: 'Regular checkup',
    },
    status: 'with-doctor',
    priority: 'normal',
    createdAt: new Date(Date.now() - 900000).toISOString(), // 15 minutes ago
    doctorId: '1',
  },
  {
    id: '3',
    queueNumber: 3,
    patient: {
      id: '3',
      name: 'James Wilson',
      age: 28,
      gender: 'Male',
      phone: '+1-555-0103',
      complaint: 'Skin rash on arms',
    },
    status: 'waiting',
    priority: 'normal',
    createdAt: new Date(Date.now() - 600000).toISOString(), // 10 minutes ago
    doctorId: '3', // Dermatology
  },
  {
    id: '4',
    queueNumber: 4,
    patient: {
      id: '4',
      name: 'Emma Brown',
      age: 8,
      gender: 'Female',
      phone: '+1-555-0104',
      complaint: 'Fever and cough',
    },
    status: 'waiting',
    priority: 'normal',
    createdAt: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
    doctorId: '5', // Pediatrics
  },
]

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patient: {
      id: '5',
      name: 'Alice Johnson',
      age: 35,
      gender: 'Female',
      phone: '+1-555-0105',
      email: 'alice@email.com',
    },
    doctorId: '1',
    dateTime: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
    duration: 30,
    status: 'confirmed',
    type: 'consultation',
    notes: 'Annual physical exam',
    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
  },
  {
    id: '2',
    patient: {
      id: '6',
      name: 'Tom Anderson',
      age: 52,
      gender: 'Male',
      phone: '+1-555-0106',
      email: 'tom@email.com',
    },
    doctorId: '2',
    dateTime: new Date(Date.now() + 7200000).toISOString(), // 2 hours from now
    duration: 45,
    status: 'booked',
    type: 'follow-up',
    notes: 'Blood pressure follow-up',
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
  },
  {
    id: '3',
    patient: {
      id: '7',
      name: 'Sophie Miller',
      age: 29,
      gender: 'Female',
      phone: '+1-555-0107',
      email: 'sophie@email.com',
    },
    doctorId: '3',
    dateTime: new Date(Date.now() + 86400000).toISOString(), // Tomorrow same time
    duration: 30,
    status: 'booked',
    type: 'consultation',
    notes: 'Skin consultation',
    createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
  },
  {
    id: '4',
    patient: {
      id: '8',
      name: 'Alex Taylor',
      age: 41,
      gender: 'Male',
      phone: '+1-555-0108',
      email: 'alex@email.com',
    },
    doctorId: '4',
    dateTime: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    duration: 60,
    status: 'completed',
    type: 'consultation',
    notes: 'Knee pain evaluation',
    createdAt: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
  },
]