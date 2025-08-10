# 🏥 Dileep Front Desk System - Interview Project

A complete full-stack clinic management system built with modern technologies for front desk operations.

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js 18+ installed
- MySQL installed (for full backend) OR Supabase account (recommended)

### Option 1: Frontend Only (Fastest)
```bash
npm install
npm run dev
```
- Open http://localhost:3000
- Login: `frontdesk` / `clinic2024`
- Uses mock data for demo

### Option 2: Full Stack with Supabase (Recommended)
```bash
# 1. Setup Supabase (2 minutes)
# - Go to supabase.com
# - Create project: dileep-front-desk
# - Copy URL and API key to .env.local

# 2. Create database tables
# - Go to Supabase SQL Editor
# - Run the SQL from: supabase/migrations/create_tables.sql

# 3. Start application
npm install
npm run dev
```

### Option 3: Full Stack with Local MySQL
```bash
# 1. Setup database
mysql -u root -p
CREATE DATABASE clinic_db;
source create-database.sql

# 2. Update backend/.env with your MySQL credentials

# 3. Install and start
npm run setup
npm run dev:full
```

## 🎯 Demo Credentials
- **Username**: `frontdesk`
- **Password**: `clinic2024`

## 🛠️ Tech Stack
- **Frontend**: Next.js 13, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript, JWT Auth
- **Database**: MySQL/Supabase with TypeORM
- **UI**: Radix UI components, Lucide icons

## 📱 Features
- ✅ Secure authentication system
- ✅ Doctor management with real-time status
- ✅ Queue management for walk-in patients
- ✅ Appointment scheduling system
- ✅ Responsive design for all devices
- ✅ Professional UI with animations

## 🏗️ Project Structure
```
├── app/                    # Next.js 13 app directory
├── components/             # Reusable UI components
├── lib/                   # Utilities and configurations
├── backend/               # NestJS backend API
├── supabase/             # Database migrations
└── docs/                 # Documentation
```

## 🌐 Deployment
- **Frontend**: Vercel, Netlify
- **Backend**: Railway, Heroku
- **Database**: Supabase (recommended), AWS RDS

## 📋 Interview Highlights
- Modern full-stack architecture
- TypeScript throughout
- Real-time database operations
- Professional UI/UX design
- Production-ready code quality
- Comprehensive error handling

## 🔧 Development
```bash
npm run dev          # Start frontend only
npm run dev:full     # Start frontend + backend
npm run build:all    # Build everything
npm run lint         # Check code quality
```

Perfect for demonstrating full-stack development skills! 🚀