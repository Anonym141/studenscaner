# 🚀 Deployment Guide - Student Attendance System

Panduan lengkap untuk deploy sistem ke production.

---

## 📋 Checklist Pre-Deployment

- [ ] MongoDB Atlas setup & tested
- [ ] Environment variables configured
- [ ] Server tested locally
- [ ] API endpoints tested
- [ ] APK built and tested
- [ ] Documentation updated
- [ ] Backup strategy planned

---

## 🌐 Deploy Server ke Cloud

### Option 1: Railway.app (Recommended - GRATIS)

**Kelebihan:**
- ✅ Free tier generous
- ✅ Automatic HTTPS
- ✅ Easy deployment
- ✅ Auto-restart on crashes
- ✅ Environment variables management

**Langkah-langkah:**

1. **Buat akun Railway**
   ```
   https://railway.app
   ```

2. **Install Railway CLI** (opsional)
   ```bash
   npm install -g @railway/cli
   railway login
   ```

3. **Deploy via GitHub** (Recommended)
   - Push code ke GitHub
   - Connect Railway dengan GitHub
   - Select repository
   - Railway auto-detect Node.js app

4. **Set Environment Variables di Railway Dashboard**
   ```
   MONGODB_URI=mongodb+srv://...
   PORT=3000
   NODE_ENV=production
   JWT_SECRET=your-secret-key
   QR_EXPIRY_MINUTES=15
   MAX_QR_PER_DAY=2
   ```

5. **Deploy**
   - Railway akan auto-deploy
   - Dapatkan URL: `https://student-attendance-production.up.railway.app`

---

### Option 2: Render.com (GRATIS)

**Langkah-langkah:**

1. **Buat akun Render**
   ```
   https://render.com
   ```

2. **New Web Service**
   - Connect GitHub repository
   - Name: `studentdb`
   - Environment: `Node`
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && npm start`

3. **Environment Variables**
   Tambahkan di Render dashboard:
   ```
   MONGODB_URI
   PORT
   NODE_ENV
   JWT_SECRET
   QR_EXPIRY_MINUTES
   MAX_QR_PER_DAY
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment
   - URL: `https://studentdb.onrender.com`

---

### Option 3: VPS (DigitalOcean, Vultr, Linode)

**Untuk production besar dengan kontrol penuh**

#### Setup VPS Ubuntu 22.04

```bash
# 1. Update system
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Install PM2
sudo npm install -g pm2

# 4. Install Nginx
sudo apt install nginx -y

# 5. Setup Firewall
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# 6. Clone repository
cd /var/www
sudo git clone https://github.com/yourusername/student-attendance-system.git
cd student-attendance-system/server

# 7. Install dependencies
npm install

# 8. Create .env file
sudo nano .env
# Paste environment variables

# 9. Start with PM2
pm2 start server.js --name studentdb
pm2 save
pm2 startup

# 10. Configure Nginx
sudo nano /etc/nginx/sites-available/studentdb
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/studentdb /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Setup SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

---

### Option 4: Heroku (PAID - $5/month)

**Note:** Heroku menghapus free tier November 2022

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create studentdb-app

# Add Procfile
echo "web: cd server && npm start" > Procfile

# Set environment variables
heroku config:set MONGODB_URI="mongodb+srv://..."
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET="your-secret-key"

# Deploy
git push heroku main

# Open app
heroku open
```

---

## 📱 Build & Deploy APK

### Development APK

```bash
cd cordova-app

# Update API URL in config.js
nano www/js/config.js
# Change API_URL to production URL

# Build
cordova build android

# APK location:
# platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

### Production APK (Signed)

1. **Generate Keystore**
   ```bash
   keytool -genkey -v -keystore studentapp.keystore -alias studentapp -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Create build.json**
   ```json
   {
     "android": {
       "release": {
         "keystore": "studentapp.keystore",
         "storePassword": "your-password",
         "alias": "studentapp",
         "password": "your-password"
       }
     }
   }
   ```

3. **Build Release APK**
   ```bash
   cordova build android --release
   ```

4. **APK Location:**
   ```
   platforms/android/app/build/outputs/apk/release/app-release.apk
   ```

### Distribute APK

**Option 1: Direct Distribution**
- Upload ke Google Drive / Dropbox
- Share link ke siswa
- Install manual

**Option 2: Google Play Store**
- Create Developer Account ($25 one-time)
- Create app listing
- Upload APK/AAB
- Review process (1-3 hari)

**Option 3: Internal Distribution (untuk testing)**
- Google Play Console → Internal testing
- Add testers by email
- Distribute via link

---

## 🔧 Post-Deployment Configuration

### 1. Update Aplikasi dengan Production URL

**File:** `cordova-app/www/js/config.js`
```javascript
const API_URL = 'https://your-production-url.com';
```

### 2. Test All Endpoints

```bash
# Test server
curl https://your-server.com

# Test login
curl -X POST https://your-server.com/api/login \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024001","password":"password123"}'

# Test generate QR
curl -X POST https://your-server.com/api/generate-qr \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024001"}'
```

### 3. Monitor Server

**Railway/Render:**
- Check logs in dashboard
- Setup alerts for errors

**VPS with PM2:**
```bash
# View logs
pm2 logs studentdb

# Monitor
pm2 monit

# Restart if needed
pm2 restart studentdb
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- ❌ NEVER commit .env to git
- ✅ Use platform-specific env var management
- ✅ Rotate secrets regularly

### 2. MongoDB Security
- ✅ Use strong passwords
- ✅ Enable IP whitelist (atau 0.0.0.0/0 untuk cloud)
- ✅ Regular backups
- ✅ Enable MongoDB Atlas monitoring

### 3. Server Security
- ✅ Keep dependencies updated
- ✅ Use HTTPS (SSL/TLS)
- ✅ Implement rate limiting
- ✅ Monitor for unusual activity

---

## 📊 Monitoring & Maintenance

### Logs

**Railway:**
```bash
railway logs
```

**Render:**
- Check logs in dashboard

**VPS with PM2:**
```bash
pm2 logs studentdb --lines 100
```

### Backup MongoDB

**Manual Backup:**
```bash
mongodump --uri="mongodb+srv://..." --out=./backup
```

**Automated Backup (MongoDB Atlas):**
- Enable automatic backups in Atlas dashboard
- Configure backup frequency
- Test restore procedure

### Server Monitoring

**Free Tools:**
- UptimeRobot (uptime monitoring)
- LogRocket (error tracking)
- MongoDB Atlas Monitoring

---

## 🐛 Troubleshooting Production

### Server tidak bisa diakses
```bash
# Check server status
pm2 status

# Check logs
pm2 logs studentdb

# Restart server
pm2 restart studentdb
```

### MongoDB connection error
- Verify connection string
- Check IP whitelist
- Verify credentials
- Check MongoDB Atlas status

### APK tidak bisa connect ke server
- Verify API_URL in config.js
- Check if server is running
- Test server URL in browser
- Check CORS configuration

---

## 📈 Scaling Considerations

### When to Scale

- More than 1000 concurrent users
- Response time > 3 seconds
- High CPU/Memory usage

### Scaling Options

1. **Vertical Scaling** (Upgrade server resources)
   - Railway: Upgrade plan
   - VPS: Upgrade instance size

2. **Horizontal Scaling** (Multiple servers)
   - Load balancer
   - Multiple server instances
   - Redis for session management

3. **Database Scaling**
   - MongoDB Atlas: Upgrade tier
   - Add read replicas
   - Implement caching

---

## ✅ Deployment Checklist

### Pre-deployment
- [ ] All tests passing
- [ ] Environment variables set
- [ ] MongoDB connection tested
- [ ] API documentation updated
- [ ] Backup strategy in place

### Deployment
- [ ] Server deployed
- [ ] Database seeded
- [ ] SSL/HTTPS configured
- [ ] Domain configured (if applicable)
- [ ] Monitoring setup

### Post-deployment
- [ ] All endpoints tested
- [ ] APK updated with production URL
- [ ] APK tested end-to-end
- [ ] Documentation updated
- [ ] Team notified

---

## 📞 Support

**Issues during deployment?**
1. Check server logs first
2. Verify environment variables
3. Test MongoDB connection
4. Review error messages carefully
5. Check firewall settings

---

**🎉 Deployment Complete! System is now live!**
