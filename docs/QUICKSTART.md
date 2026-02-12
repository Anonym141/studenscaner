# 🚀 Quick Start Guide - Sistem Absensi QR Code

## ⚡ Setup Cepat (5 Menit)

### 1. Setup MongoDB (2 menit)
```bash
1. Buka https://www.mongodb.com/cloud/atlas
2. Sign up / Login
3. Create Free Cluster
4. Create Database User
5. Whitelist IP: 0.0.0.0/0
6. Get Connection String
```

### 2. Setup Server (2 menit)
```bash
cd server
npm install
cp .env.example .env
# Edit .env dengan MongoDB URI Anda
node seed.js
npm start
```

Server running di: `http://localhost:3000`

### 3. Setup Aplikasi Cordova (1 menit)
```bash
cd cordova-app
npm install -g cordova
cordova platform add android
# Edit www/js/config.js - ganti API_URL
cordova build android
```

APK location: `platforms/android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🎯 Testing

### Test Server
```bash
# Akses di browser
http://localhost:3000

# Test API Login
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024001","password":"password123"}'
```

### Test Aplikasi
1. Install APK di HP Android
2. Login dengan:
   - NIS: `2024001`
   - Password: `password123`
3. Generate QR Code
4. Buka website guru → Scan QR

---

## 🔑 Demo Credentials

| Role  | NIS/Username | Password    |
|-------|--------------|-------------|
| Siswa | 2024001      | password123 |
| Siswa | 2024002      | password123 |
| Siswa | 2024003      | password123 |
| Siswa | 2024004      | password123 |
| Siswa | 2024005      | password123 |

---

## 📱 URL yang Perlu Diakses

### Development (Localhost)
- Server API: `http://localhost:3000`
- Website Guru: `http://localhost:3000`
- Dashboard: `http://localhost:3000/index.html`
- Scan QR: `http://localhost:3000/scan.html`
- Tidak Hadir: `http://localhost:3000/absent.html`

### Production (Setelah Deploy)
- Ganti semua `localhost:3000` dengan URL server production Anda
- Contoh: `https://studentdb.railway.app`

---

## 🐛 Troubleshooting Cepat

| Masalah | Solusi |
|---------|--------|
| Server error "MongoDB connection failed" | Cek .env, pastikan MONGODB_URI benar |
| Aplikasi "Cannot connect to server" | Cek config.js, pastikan API_URL benar |
| QR tidak muncul | Cek internet, sudah login?, maksimal 2x/hari |
| Scan QR gagal | QR expired?, sudah dipakai?, izinkan kamera |

---

## ✅ Checklist Deploy Production

- [ ] MongoDB Atlas setup & connection string
- [ ] Server deployed (Railway/Render/VPS)
- [ ] Environment variables di production
- [ ] Test semua API endpoint
- [ ] Update API_URL di config.js aplikasi
- [ ] Build APK production
- [ ] Test end-to-end flow
- [ ] Backup database

---

## 🎉 Selesai!

Sistem siap digunakan. Dokumentasi lengkap ada di `docs/README.md`

**Support:**
- Baca dokumentasi lengkap
- Cek console log untuk debugging
- Test di localhost dulu sebelum production
