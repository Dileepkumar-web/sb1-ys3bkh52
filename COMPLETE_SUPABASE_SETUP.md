# 🚀 Complete Supabase Database Setup Guide
## Step-by-Step Instructions for Interview Project

## 📋 **Overview**
This guide will help you connect your Dileep Front Desk System to Supabase database in 10 minutes. Perfect for your interview submission!

---

## 🎯 **Step 1: Create Supabase Account & Project**

### **1.1 Sign Up for Supabase**
1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign up with GitHub (recommended) or email
4. Verify your email if required

### **1.2 Create New Project**
1. Click **"New Project"** 
2. Choose your organization (or create one)
3. Fill in project details:
   - **Name**: `dileep-front-desk-system`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
4. Click **"Create new project"**
5. Wait 2-3 minutes for project setup

---

## 🔑 **Step 2: Get Your Supabase Credentials**

### **2.1 Find Your Project Settings**
1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these two values:

```
Project URL: https://your-project-id.supabase.co
Anon Public Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### **2.2 Update Environment Variables**
1. In your project root, edit `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**⚠️ Important**: Replace with your actual values from Step 2.1

---

## 🗄️ **Step 3: Create Database Tables**

### **3.1 Open SQL Editor**
1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**

### **3.2 Run Database Schema**
Copy and paste this complete SQL script:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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

-- Create policies (allow all operations for demo)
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
```

### **3.3 Execute the SQL**
1. Click **"Run"** button
2. Wait for "Success. No rows returned" message
3. Go to **Table Editor** to verify tables are created

---

## 🚀 **Step 4: Install Dependencies & Start Application**

### **4.1 Install Supabase Client**
```bash
npm install @supabase/supabase-js
```

### **4.2 Start the Application**
```bash
npm run dev
```

### **4.3 Test the Application**
1. Open http://localhost:3000
2. Login with:
   - **Username**: `frontdesk`
   - **Password**: `clinic2024`
3. Test all features:
   - ✅ Dashboard overview
   - ✅ Doctor management
   - ✅ Queue system
   - ✅ Appointments

---

## ✅ **Step 5: Verify Everything Works**

### **5.1 Check Database Connection**
- Go to **Dashboard** - should show stats
- Go to **Doctors** - should show 6 sample doctors
- Try adding a new doctor
- Try updating doctor status

### **5.2 Test Real-time Features**
- Add a patient to queue
- Change appointment status
- Update doctor availability

### **5.3 Check Supabase Dashboard**
- Go to **Table Editor** in Supabase
- Verify data is being saved
- Check real-time updates

---

## 🎯 **For Your Interview Submission**

### **Option 1: Send Code + Instructions**
1. Create a ZIP file of your project
2. Include this setup guide
3. Mention: "Real Supabase database included"

### **Option 2: Deploy Live (Recommended)**
1. Deploy frontend to **Vercel** (free)
2. Database already hosted on **Supabase**
3. Send live demo link

### **Option 3: Screen Recording**
1. Record a 5-minute demo
2. Show all features working
3. Highlight real database operations

---

## 🔧 **Troubleshooting**

### **Common Issues:**

**❌ "Invalid API key"**
- Double-check your `.env.local` file
- Ensure no extra spaces in the keys
- Restart the development server

**❌ "Table doesn't exist"**
- Go to Supabase SQL Editor
- Re-run the database schema
- Check Table Editor for tables

**❌ "CORS error"**
- Supabase handles CORS automatically
- Check your Project URL is correct
- Ensure you're using the right environment

**❌ "Connection failed"**
- Check internet connection
- Verify Supabase project is active
- Try refreshing the page

---

## 🏆 **Success Checklist**

Before submitting your interview project:

- [ ] ✅ Supabase project created
- [ ] ✅ Environment variables set
- [ ] ✅ Database tables created with sample data
- [ ] ✅ Application runs without errors
- [ ] ✅ Login works (frontdesk/clinic2024)
- [ ] ✅ All CRUD operations work
- [ ] ✅ Real-time updates functional
- [ ] ✅ Professional UI/UX
- [ ] ✅ Documentation included

---

## 🎉 **You're Ready!**

Your **Dileep Front Desk System** is now connected to a real Supabase database and ready for interview submission! 

**Key Benefits for Interview:**
- ✅ **Real Database** - Not just mock data
- ✅ **Professional Setup** - Production-ready
- ✅ **Modern Stack** - Latest technologies
- ✅ **Live Demo** - Works anywhere
- ✅ **Scalable** - Enterprise-grade

**Total Setup Time: ~10 minutes**
**Impression Level: 🔥 Professional**

Good luck with your interview! 🚀