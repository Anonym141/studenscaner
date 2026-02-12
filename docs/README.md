# 📚 Sistem Absensi Siswa Berbasis QR Code

## 🎯 Deskripsi Project

Sistem absensi siswa modern berbasis QR Code dengan dua komponen utama:
1. **StudenApp** - Aplikasi Android untuk siswa (Cordova)
2. **StudentDB** - Server & Website untuk guru (Node.js + MongoDB)

---

## 📋 Fitur Utama

### Aplikasi Siswa (StudenApp)
- ✅ Login dengan NIS dan Password
- ✅ Generate QR Code unik untuk absensi
- ✅ QR Code berlaku 15 menit
- ✅ Maksimal 2x generate per hari
- ✅ Profil siswa lengkap
- ✅ Timer countdown QR Code

### Website Guru (StudentDB)
- ✅ Dashboard real-time absensi
- ✅ Scan QR Code dengan kamera
- ✅ Daftar siswa hadir hari ini
- ✅ Daftar siswa tidak hadir
- ✅ Statistik absensi
- ✅ Update otomatis (Socket.IO)

---

## 🛠️ Teknologi yang Digunakan

### Backend
- Node.js v18+
- Express.js
- MongoDB (Cloud)
- Socket.IO (Real-time)
- bcryptjs (Password hashing)
- UUID (Token generation)

### Frontend Guru
- HTML5
- CSS3
- JavaScript (Vanilla)
- Html5-QRCode (Scanner)
- Socket.IO Client

### Aplikasi Siswa
- Apache Cordova
- HTML5/CSS3/JavaScript
- QRCode.js
- LocalStorage

---

## 📦 Instalasi & Setup

### 1️⃣ Setup MongoDB Cloud

1. Buat akun di [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Buat cluster baru (Free tier)
3. Setup Database User & Password
4. Whitelist IP Address (0.0.0.0/0 untuk akses dari mana saja)
5. Dapatkan Connection String:
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/studentdb
   ```

### 2️⃣ Setup Server (Backend)

```bash
# Masuk ke folder server
cd server

# Install dependencies
npm install

# Copy .env.example ke .env
cp .env.example .env

# Edit file .env dan isi dengan data Anda
nano .env
```

**Isi file .env:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/studentdb?retryWrites=true&w=majority
PORT=3000
NODE_ENV=production
JWT_SECRET=your-secret-key-change-this
QR_EXPIRY_MINUTES=15
MAX_QR_PER_DAY=2
ATTENDANCE_DEADLINE_HOUR=7
ATTENDANCE_DEADLINE_MINUTE=30
```

**Seed data dummy siswa:**
```bash
node seed.js
```

**Jalankan server:**
```bash
# Development
npm run dev

# Production
npm start
```

Server akan berjalan di `http://localhost:3000`

### 3️⃣ Deploy Server ke Cloud

#### Option A: Deploy ke Railway.app (GRATIS)

1. Buat akun di [Railway.app](https://railway.app)
2. Install Railway CLI atau gunakan GitHub integration
3. Deploy:
   ```bash
   railway login
   railway init
   railway up
   ```
4. Set environment variables di Railway Dashboard
5. Dapatkan URL production (misal: `https://studentdb.railway.app`)

#### Option B: Deploy ke Render.com (GRATIS)

1. Buat akun di [Render.com](https://render.com)
2. New → Web Service
3. Connect repository GitHub
4. Set environment variables
5. Deploy

#### Option C: Deploy ke VPS (DigitalOcean, Vultr, dll)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone <your-repo>
cd server

# Install dependencies
npm install

# Start dengan PM2
pm2 start server.js --name studentdb
pm2 save
pm2 startup
```

### 4️⃣ Setup Aplikasi Cordova (StudenApp)

```bash
# Install Cordova globally
npm install -g cordova

# Masuk ke folder cordova-app
cd cordova-app

# Install Android platform
cordova platform add android

# Edit file www/js/config.js
# Ganti API_URL dengan URL server production Anda
nano www/js/config.js
```

**www/js/config.js:**
```javascript
const API_URL = 'https://your-server-url.com'; // Ganti dengan URL server Anda
```

**Build APK:**
```bash
# Build untuk Android
cordova build android

# Build APK release
cordova build android --release

# APK akan berada di:
# platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

**Install APK ke HP:**
1. Transfer file APK ke HP Android
2. Aktifkan "Install from Unknown Sources"
3. Tap file APK dan install

---

## 🎮 Cara Menggunakan Sistem

### Untuk Siswa:

1. **Install Aplikasi StudenApp**
   - Download dan install APK di HP Android

2. **Login**
   - Buka aplikasi StudenApp
   - Masukkan NIS dan Password
   - Demo: NIS `2024001`, Password `password123`

3. **Generate QR Code**
   - Tekan tombol "Generate QR Code"
   - QR akan aktif selama 15 menit
   - Maksimal 2x generate per hari

4. **Tunjukkan QR ke Guru**
   - Tunjukkan QR Code di layar HP
   - Guru akan scan menggunakan kamera

### Untuk Guru:

1. **Akses Website**
   - Buka browser, akses URL server
   - Contoh: `https://studentdb.railway.app`

2. **Dashboard**
   - Lihat daftar siswa yang sudah absen (real-time)
   - Lihat statistik absensi

3. **Scan QR Code**
   - Klik tombol "Scan QR"
   - Izinkan akses kamera
   - Arahkan ke QR Code siswa
   - Sistem otomatis mencatat absensi

4. **Lihat Tidak Hadir**
   - Klik "Tidak Hadir"
   - Lihat daftar siswa yang belum absen

---

## 📊 Data Dummy Siswa

| NIS     | Password    | Nama              | Kelas      | Jurusan                        |
|---------|-------------|-------------------|------------|--------------------------------|
| 2024001 | password123 | Ahmad Rizki       | XII RPL 1  | Rekayasa Perangkat Lunak      |
| 2024002 | password123 | Siti Nurhaliza    | XII RPL 1  | Rekayasa Perangkat Lunak      |
| 2024003 | password123 | Budi Santoso      | XII TKJ 1  | Teknik Komputer dan Jaringan  |
| 2024004 | password123 | Dewi Lestari      | XII MM 1   | Multimedia                     |
| 2024005 | password123 | Eko Prasetyo      | XII RPL 2  | Rekayasa Perangkat Lunak      |

---

## 🔒 Keamanan

- Password di-hash dengan bcryptjs
- QR Code token acak dengan UUID
- Token expire otomatis setelah 15 menit
- Validasi di backend untuk setiap request
- CORS protection
- Rate limiting untuk generate QR

---

## 📱 Struktur Database

### Collection: users
```json
{
  "nis": "2024001",
  "password": "$2a$10$...", // hashed
  "nama": "Ahmad Rizki",
  "kelas": "XII RPL 1",
  "jurusan": "Rekayasa Perangkat Lunak"
}
```

### Collection: qr_tokens
```json
{
  "nis": "2024001",
  "token_qr": "uuid-v4-token",
  "tanggal": "2024-02-03",
  "waktu_buat": "2024-02-03T07:00:00Z",
  "expired_at": "2024-02-03T07:15:00Z",
  "status": "aktif", // aktif | kadaluarsa | terpakai
  "used": false
}
```

### Collection: attendance
```json
{
  "nis": "2024001",
  "nama": "Ahmad Rizki",
  "kelas": "XII RPL 1",
  "jurusan": "Rekayasa Perangkat Lunak",
  "waktu_scan": "2024-02-03T07:10:00Z",
  "tanggal": "2024-02-03",
  "status": "hadir",
  "token_used": "uuid-v4-token"
}
```

---

## 🌐 API Endpoints

### Authentication
- `POST /api/login` - Login siswa
- `GET /api/profile/:nis` - Get profil siswa

### QR Code
- `POST /api/generate-qr` - Generate QR token
- `POST /api/scan-qr` - Validasi & scan QR

### Attendance
- `GET /api/attendance/today` - Daftar hadir hari ini
- `GET /api/attendance/absent` - Daftar tidak hadir
- `GET /api/students` - Daftar semua siswa

---

## 🚀 Tips Deployment Production

1. **Gunakan HTTPS** untuk keamanan
2. **Set environment variables** dengan benar
3. **Backup database** secara berkala
4. **Monitor server** dengan PM2 atau Railway logs
5. **Update dependencies** secara berkala
6. **Gunakan .gitignore** untuk file sensitif

---

## ⚙️ Konfigurasi Lanjutan

### Mengubah Waktu Expired QR
Edit file `.env`:
```env
QR_EXPIRY_MINUTES=15  # Ganti dengan nilai yang diinginkan
```

### Mengubah Maksimal Generate per Hari
Edit file `.env`:
```env
MAX_QR_PER_DAY=2  # Ganti dengan nilai yang diinginkan
```

### Mengubah Batas Waktu Absensi
Edit file `.env`:
```env
ATTENDANCE_DEADLINE_HOUR=7
ATTENDANCE_DEADLINE_MINUTE=30
```

---

## 🐛 Troubleshooting

### Server tidak bisa connect ke MongoDB
- Cek connection string di .env
- Pastikan IP sudah di-whitelist di MongoDB Atlas
- Cek username dan password MongoDB

### Aplikasi tidak bisa connect ke server
- Pastikan URL di `config.js` sudah benar
- Cek apakah server sudah running
- Pastikan HP terkoneksi internet

### QR Code tidak muncul di aplikasi
- Cek koneksi internet
- Pastikan sudah login
- Cek apakah sudah generate 2x hari ini

### Scan QR gagal
- Pastikan QR Code belum expired
- Cek apakah QR sudah pernah dipakai
- Izinkan akses kamera di browser

---

## 📞 Support

Jika ada pertanyaan atau masalah:
1. Cek dokumentasi ini dengan teliti
2. Cek console browser/logcat untuk error
3. Cek log server untuk debugging

---

## 📄 License

MIT License - Bebas digunakan untuk project pribadi atau komersial

---

## ✨ Pengembangan Selanjutnya

Ide untuk pengembangan lebih lanjut:
- [ ] Notifikasi push untuk siswa
- [ ] Laporan absensi bulanan
- [ ] Export data ke Excel
- [ ] Multi sekolah/kelas
- [ ] Absensi pulang
- [ ] Izin/sakit dengan upload surat
- [ ] Face recognition backup
- [ ] Parent dashboard
- [ ] Integrasi dengan LMS

---

**Dibuat dengan ❤️ untuk kemudahan absensi sekolah**
