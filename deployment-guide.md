# 🚀 Dileep Front Desk System - Deployment Guide

## 📋 Hosting Options

### 1. **Frontend Hosting (Next.js)**
- **Vercel** (Recommended) - Free tier available
- **Netlify** - Free tier available  
- **AWS Amplify** - Pay as you go
- **DigitalOcean App Platform** - $5/month

### 2. **Backend Hosting (NestJS)**
- **Railway** - $5/month (Recommended)
- **Heroku** - $7/month
- **DigitalOcean Droplet** - $6/month
- **AWS EC2** - Variable pricing

### 3. **Database Hosting (MySQL)**
- **PlanetScale** - Free tier available (Recommended)
- **AWS RDS** - $15/month minimum
- **DigitalOcean Managed Database** - $15/month
- **Railway MySQL** - $5/month

## 🌐 Quick Deployment (Recommended Stack)

### **Option 1: All-in-One (Railway)**
1. **Deploy Backend + Database on Railway**
   - Connect GitHub repository
   - Railway auto-detects NestJS
   - Add MySQL database service
   - Set environment variables

2. **Deploy Frontend on Vercel**
   - Connect GitHub repository
   - Vercel auto-detects Next.js
   - Set `NEXT_PUBLIC_API_URL` to Railway backend URL

**Total Cost: ~$10/month**

### **Option 2: Free Tier (Limited)**
1. **Backend**: Railway free tier (500 hours/month)
2. **Database**: PlanetScale free tier (5GB)
3. **Frontend**: Vercel free tier

**Total Cost: $0/month (with limitations)**

## 🔧 Step-by-Step Deployment

### **Step 1: Prepare for Production**

1. **Update Environment Variables**
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app

# Backend (.env.production)
NODE_ENV=production
DB_HOST=your-database-host
DB_USERNAME=your-db-username
DB_PASSWORD=your-db-password
JWT_SECRET=your-super-secure-secret
CORS_ORIGINS=https://your-frontend-url.vercel.app
```

2. **Build and Test Locally**
```bash
# Frontend
npm run build
npm start

# Backend
cd backend
npm run build
npm run start:prod
```

### **Step 2: Deploy Backend (Railway)**

1. **Create Railway Account**: [railway.app](https://railway.app)
2. **Connect GitHub**: Link your repository
3. **Deploy Backend**:
   - Select backend folder
   - Add MySQL database service
   - Set environment variables
   - Deploy automatically

4. **Set Environment Variables**:
```
NODE_ENV=production
DB_HOST=[Railway MySQL Host]
DB_PORT=3306
DB_USERNAME=[Railway MySQL User]
DB_PASSWORD=[Railway MySQL Password]
DB_NAME=clinic_db
JWT_SECRET=your-secure-secret-2024
CORS_ORIGINS=https://your-frontend.vercel.app
```

### **Step 3: Deploy Frontend (Vercel)**

1. **Create Vercel Account**: [vercel.com](https://vercel.com)
2. **Connect GitHub**: Import your repository
3. **Configure Build Settings**:
   - Framework: Next.js
   - Root Directory: `/` (if frontend is in root)
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **Set Environment Variables**:
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
NEXT_PUBLIC_APP_NAME=Dileep Front Desk System
```

### **Step 4: Database Setup**

1. **Create Database Schema**:
   - Connect to your production database
   - Run the SQL from `create-database.sql`
   - Verify all tables are created

2. **Test Connection**:
   - Check backend logs for successful DB connection
   - Test API endpoints

## 🔒 Security Checklist

- [ ] Change default JWT secret
- [ ] Use strong database passwords
- [ ] Enable HTTPS (SSL certificates)
- [ ] Set proper CORS origins
- [ ] Remove development logs in production
- [ ] Enable database backups
- [ ] Set up monitoring and alerts

## 📊 Monitoring & Maintenance

### **Health Checks**
- Backend API: `GET /health`
- Database connectivity
- Frontend loading time

### **Backup Strategy**
- Daily database backups
- Code repository backups
- Environment variables backup

### **Updates**
- Regular dependency updates
- Security patches
- Feature deployments

## 💰 Cost Estimation

### **Small Clinic (< 50 users)**
- **Railway**: $10/month (Backend + Database)
- **Vercel**: Free (Frontend)
- **Total**: ~$10/month

### **Medium Clinic (50-200 users)**
- **Railway Pro**: $20/month
- **Vercel Pro**: $20/month
- **Total**: ~$40/month

### **Large Clinic (200+ users)**
- **AWS/DigitalOcean**: $50-100/month
- **Dedicated Database**: $30-50/month
- **CDN + Monitoring**: $20/month
- **Total**: ~$100-170/month

## 🆘 Troubleshooting

### **Common Issues**
1. **CORS Errors**: Check CORS_ORIGINS environment variable
2. **Database Connection**: Verify host, port, credentials
3. **Build Failures**: Check Node.js version compatibility
4. **API Timeouts**: Increase timeout values

### **Support Resources**
- Railway Documentation: [docs.railway.app](https://docs.railway.app)
- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Next.js Deployment: [nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)

## 🎯 Go Live Checklist

- [ ] Backend deployed and running
- [ ] Database created and populated
- [ ] Frontend deployed and accessible
- [ ] API endpoints working
- [ ] Authentication functional
- [ ] All features tested
- [ ] SSL certificates active
- [ ] Domain configured
- [ ] Monitoring set up
- [ ] Backups configured

Your Dileep Front Desk System is now ready for production! 🎉