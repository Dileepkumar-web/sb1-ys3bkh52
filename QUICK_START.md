# 🚀 Quick Start Guide - Interview Setup

## 📋 Choose Your Setup Method

### 🎯 **Method 1: Frontend Demo (2 minutes)**
**Perfect for quick demo with mock data**

```bash
npm install
npm run dev
```
- Open: http://localhost:3000
- Login: `frontdesk` / `clinic2024`
- All features work with sample data

---

### 🌟 **Method 2: Supabase Database (5 minutes)**
**Recommended for interview - Real database!**

#### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up and create project: `dileep-front-desk`
3. Go to Settings → API, copy:
   - Project URL
   - Anon public key

#### Step 2: Update Environment
Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

#### Step 3: Create Database
1. Go to Supabase → SQL Editor
2. Copy entire content from `supabase/migrations/create_tables.sql`
3. Click "Run" - creates all tables + sample data

#### Step 4: Start Application
```bash
npm install @supabase/supabase-js
npm run dev
```

---

### 🔧 **Method 3: Full Local Stack (10 minutes)**
**Complete local development setup**

#### Step 1: Setup MySQL
```bash
mysql -u root -p
CREATE DATABASE clinic_db;
source create-database.sql
```

#### Step 2: Configure Backend
Edit `backend/.env`:
```env
DB_HOST=localhost
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_NAME=clinic_db
```

#### Step 3: Install & Start
```bash
npm run setup
npm run dev:full
```

---

## ✅ **Verification Checklist**

After setup, verify these work:
- [ ] Login page loads
- [ ] Can login with `frontdesk` / `clinic2024`
- [ ] Dashboard shows statistics
- [ ] Can view doctors list
- [ ] Can add/edit doctors
- [ ] Queue management works
- [ ] Appointment calendar loads

---

## 🎯 **For Interview Submission**

### **Option A: Send Code**
- ZIP the entire project
- Include this QUICK_START.md
- Mention setup method in email

### **Option B: Live Demo**
- Deploy to Vercel (frontend)
- Use Supabase (database)
- Send live URL

### **Option C: Screen Recording**
- Record 5-minute demo
- Show all major features
- Highlight technical aspects

---

## 🆘 **Troubleshooting**

**❌ "Module not found"**
```bash
npm install
```

**❌ "Database connection failed"**
- Check .env files
- Verify database credentials
- Ensure database is running

**❌ "CORS error"**
- Check API URL in .env.local
- Ensure backend is running on port 3001

**❌ "Build failed"**
```bash
npm run build
```

---

## 🏆 **Success!**

You now have a professional full-stack application running! 

**Demo Features:**
- 👨‍⚕️ Doctor management
- 🏥 Patient queue system  
- 📅 Appointment scheduling
- 📊 Real-time dashboard
- 🔐 Secure authentication

Perfect for your interview! 🌟