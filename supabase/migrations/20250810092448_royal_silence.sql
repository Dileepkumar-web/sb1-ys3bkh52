-- Dileep Front Desk System Database Schema
-- MySQL Database Schema

-- Create Database
CREATE DATABASE IF NOT EXISTS clinic_db;
USE clinic_db;

-- Users Table (Staff Login)
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role ENUM('staff', 'admin') DEFAULT 'staff',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Doctors Table
CREATE TABLE doctors (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    location VARCHAR(100) NOT NULL,
    availability TEXT,
    status ENUM('available', 'busy', 'break', 'emergency') DEFAULT 'available',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_status (status),
    INDEX idx_specialization (specialization)
);

-- Patients Table
CREATE TABLE patients (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT,
    complaint TEXT,
    isUrgent BOOLEAN DEFAULT FALSE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_phone (phone),
    INDEX idx_urgent (isUrgent)
);

-- Appointments Table
CREATE TABLE appointments (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    patientId VARCHAR(36) NOT NULL,
    doctorId VARCHAR(36) NOT NULL,
    dateTime DATETIME NOT NULL,
    duration INT DEFAULT 30,
    status ENUM('booked', 'confirmed', 'completed', 'cancelled') DEFAULT 'booked',
    type ENUM('consultation', 'follow-up', 'emergency') DEFAULT 'consultation',
    notes TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (patientId) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES doctors(id) ON DELETE CASCADE,
    
    INDEX idx_datetime (dateTime),
    INDEX idx_status (status),
    INDEX idx_patient (patientId),
    INDEX idx_doctor (doctorId)
);

-- Queue Entries Table
CREATE TABLE queue_entries (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    queueNumber INT NOT NULL,
    patientId VARCHAR(36) NOT NULL,
    doctorId VARCHAR(36),
    status ENUM('waiting', 'with-doctor', 'completed') DEFAULT 'waiting',
    priority ENUM('normal', 'urgent') DEFAULT 'normal',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (patientId) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctorId) REFERENCES doctors(id) ON DELETE SET NULL,
    
    INDEX idx_queue_number (queueNumber),
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_patient (patientId)
);

-- Insert Default Admin User (password: clinic2024)
INSERT INTO users (username, password, name, role) VALUES 
('frontdesk', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Front Desk Staff', 'staff');

-- Insert Sample Doctors
INSERT INTO doctors (name, specialization, gender, location, availability, status) VALUES
('Dr. Sarah Johnson', 'General Medicine', 'Female', 'Room 101', 'Mon-Fri 9:00-17:00', 'available'),
('Dr. Michael Chen', 'Cardiology', 'Male', 'Room 102', 'Mon-Wed-Fri 10:00-16:00', 'busy'),
('Dr. Emily Davis', 'Dermatology', 'Female', 'Room 103', 'Tue-Thu 9:00-15:00', 'available'),
('Dr. Robert Wilson', 'Orthopedics', 'Male', 'Room 201', 'Mon-Fri 8:00-16:00', 'break'),
('Dr. Lisa Thompson', 'Pediatrics', 'Female', 'Room 202', 'Mon-Fri 9:00-17:00', 'emergency'),
('Dr. David Rodriguez', 'Neurology', 'Male', 'Room 203', 'Mon-Wed-Fri 11:00-18:00', 'available');

-- Insert Sample Patients
INSERT INTO patients (name, age, gender, phone, email, complaint, isUrgent) VALUES
('John Smith', 45, 'Male', '+1-555-0101', 'john@email.com', 'Chest pain and difficulty breathing', TRUE),
('Maria Garcia', 32, 'Female', '+1-555-0102', 'maria@email.com', 'Regular checkup', FALSE),
('James Wilson', 28, 'Male', '+1-555-0103', 'james@email.com', 'Skin rash on arms', FALSE),
('Emma Brown', 8, 'Female', '+1-555-0104', 'emma.parent@email.com', 'Fever and cough', FALSE),
('Alice Johnson', 35, 'Female', '+1-555-0105', 'alice@email.com', 'Annual physical exam', FALSE),
('Tom Anderson', 52, 'Male', '+1-555-0106', 'tom@email.com', 'Blood pressure follow-up', FALSE);