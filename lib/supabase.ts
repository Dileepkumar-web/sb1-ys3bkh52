import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Doctor {
  id: string
  name: string
  specialization: string
  gender: string
  location: string
  availability?: string
  status: 'available' | 'busy' | 'break' | 'emergency'
  created_at: string
  updated_at: string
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
  is_urgent: boolean
  created_at: string
  updated_at: string
}

export interface QueueEntry {
  id: string
  queue_number: number
  patient_id: string
  doctor_id?: string
  status: 'waiting' | 'with-doctor' | 'completed'
  priority: 'normal' | 'urgent'
  created_at: string
  updated_at: string
  patient?: Patient
  doctor?: Doctor
}

export interface Appointment {
  id: string
  patient_id: string
  doctor_id: string
  date_time: string
  duration: number
  status: 'booked' | 'confirmed' | 'completed' | 'cancelled'
  type: 'consultation' | 'follow-up' | 'emergency'
  notes?: string
  created_at: string
  updated_at: string
  patient?: Patient
  doctor?: Doctor
}