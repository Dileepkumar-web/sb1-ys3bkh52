-- Dileep Front Desk System - Supabase Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for authentication - Supabase handles this automatically)
-- We'll use Supabase Auth instead of custom users table

-- Doctors table
CREATE TABLE doctors (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL CHECK (gender IN ('Male', 'Female')),
    location VARCHAR(100) NOT NULL,
    availability TEXT,
    status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'busy', 'break', 'emergency')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Patients table
CREATE TABLE patients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL,
    gender VARCHAR(10) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    complaint TEXT,
    is_urgent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Queue entries table
CREATE TABLE queue_entries (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    queue_number INTEGER NOT NULL,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE SET NULL,
    status VARCHAR(20) DEFAULT 'waiting' CHECK (status IN ('waiting', 'with-doctor', 'completed')),
    priority VARCHAR(10) DEFAULT 'normal' CHECK (priority IN ('normal', 'urgent')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
    date_time TIMESTAMP WITH TIME ZONE NOT NULL,
    duration INTEGER DEFAULT 30,
    status VARCHAR(20) DEFAULT 'booked' CHECK (status IN ('booked', 'confirmed', 'completed', 'cancelled')),
    type VARCHAR(20) DEFAULT 'consultation' CHECK (type IN ('consultation', 'follow-up', 'emergency')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_doctors_status ON doctors(status);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_patients_phone ON patients(phone);
CREATE INDEX idx_patients_urgent ON patients(is_urgent);
CREATE INDEX idx_queue_status ON queue_entries(status);
CREATE INDEX idx_queue_priority ON queue_entries(priority);
CREATE INDEX idx_appointments_datetime ON appointments(date_time);
CREATE INDEX idx_appointments_status ON appointments(status);

-- Insert sample doctors
INSERT INTO doctors (name, specialization, gender, location, availability, status) VALUES
('Dr. Sarah Johnson', 'General Medicine', 'Female', 'Room 101', 'Mon-Fri 9:00-17:00', 'available'),
('Dr. Michael Chen', 'Cardiology', 'Male', 'Room 102', 'Mon-Wed-Fri 10:00-16:00', 'busy'),
('Dr. Emily Davis', 'Dermatology', 'Female', 'Room 103', 'Tue-Thu 9:00-15:00', 'available'),
('Dr. Robert Wilson', 'Orthopedics', 'Male', 'Room 201', 'Mon-Fri 8:00-16:00', 'break'),
('Dr. Lisa Thompson', 'Pediatrics', 'Female', 'Room 202', 'Mon-Fri 9:00-17:00', 'emergency'),
('Dr. David Rodriguez', 'Neurology', 'Male', 'Room 203', 'Mon-Wed-Fri 11:00-18:00', 'available');

-- Insert sample patients
INSERT INTO patients (name, age, gender, phone, email, complaint, is_urgent) VALUES
('John Smith', 45, 'Male', '+1-555-0101', 'john@email.com', 'Chest pain and difficulty breathing', TRUE),
('Maria Garcia', 32, 'Female', '+1-555-0102', 'maria@email.com', 'Regular checkup', FALSE),
('James Wilson', 28, 'Male', '+1-555-0103', 'james@email.com', 'Skin rash on arms', FALSE),
('Emma Brown', 8, 'Female', '+1-555-0104', 'emma.parent@email.com', 'Fever and cough', FALSE),
('Alice Johnson', 35, 'Female', '+1-555-0105', 'alice@email.com', 'Annual physical exam', FALSE),
('Tom Anderson', 52, 'Male', '+1-555-0106', 'tom@email.com', 'Blood pressure follow-up', FALSE);

-- Enable Row Level Security (RLS)
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE queue_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all operations for now - customize based on your auth needs)
CREATE POLICY "Allow all operations on doctors" ON doctors FOR ALL USING (true);
CREATE POLICY "Allow all operations on patients" ON patients FOR ALL USING (true);
CREATE POLICY "Allow all operations on queue_entries" ON queue_entries FOR ALL USING (true);
CREATE POLICY "Allow all operations on appointments" ON appointments FOR ALL USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_doctors_updated_at BEFORE UPDATE ON doctors FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_queue_entries_updated_at BEFORE UPDATE ON queue_entries FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();