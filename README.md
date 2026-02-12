# 📚 Sistem Absensi Siswa Berbasis QR Code

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![MongoDB](https://img.shields.io/badge/mongodb-cloud-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

**Sistem absensi modern untuk sekolah menggunakan teknologi QR Code**

[Fitur](#-fitur) • [Demo](#-demo) • [Instalasi](#-instalasi) • [Dokumentasi](#-dokumentasi) • [Support](#-support)

</div>

---

## 📖 Tentang Project

Sistem absensi siswa berbasis QR Code yang terdiri dari:

1. **📱 StudenApp** - Aplikasi Android untuk siswa (Apache Cordova)
2. **🖥️ StudentDB** - Server & Website untuk guru (Node.js + MongoDB)

Sistem ini dirancang untuk mempermudah proses absensi di sekolah dengan teknologi modern, aman, dan efisien.

---

## ✨ Fitur

### Aplikasi Siswa (StudenApp)
- ✅ Login dengan NIS dan Password
- ✅ Generate QR Code unik untuk absensi
- ✅ QR Code berlaku 15 menit (dapat dikonfigurasi)
- ✅ Maksimal 2x generate per hari (dapat dikonfigurasi)
- ✅ Profil siswa lengkap
- ✅ Timer countdown real-time
- ✅ Offline-capable (cache data user)

### Website Guru (StudentDB)
- ✅ Dashboard absensi real-time
- ✅ Scan QR Code dengan kamera
- ✅ Daftar siswa hadir hari ini
- ✅ Daftar siswa tidak hadir
- ✅ Statistik absensi lengkap
- ✅ Update otomatis dengan Socket.IO
- ✅ Responsive design (mobile-friendly)

---

## 🎬 Demo

### Aplikasi Siswa
<table>
<tr>
<td><img src="https://via.placeholder.com/300x600/667eea/ffffff?text=Login+Screen" alt="Login" /></td>
<td><img src="https://via.placeholder.com/300x600/667eea/ffffff?text=QR+Generator" alt="QR Generator" /></td>
<td><img src="https://via.placeholder.com/300x600/667eea/ffffff?text=Profile" alt="Profile" /></td>
</tr>
<tr>
<td align="center">Login Screen</td>
<td align="center">QR Generator</td>
<td align="center">Profile Page</td>
</tr>
</table>

### Website Guru
<table>
<tr>
<td><img src="https://via.placeholder.com/450x300/667eea/ffffff?text=Dashboard" alt="Dashboard" /></td>
<td><img src="https://via.placeholder.com/450x300/667eea/ffffff?text=QR+Scanner" alt="Scanner" /></td>
</tr>
<tr>
<td align="center">Dashboard Real-time</td>
<td align="center">QR Scanner</td>
</tr>
</table>

**Demo Credentials:**
- NIS: `2024001` | Password: `password123`
- NIS: `2024002` | Password: `password123`

---

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/yourusername/student-attendance-system.git
cd student-attendance-system

# 2. Setup Server
cd server
npm install
cp .env.example .env
# Edit .env dengan MongoDB URI Anda
node seed.js
npm start

# 3. Build Aplikasi Android
cd ../cordova-app
cordova platform add android
# Edit www/js/config.js dengan URL server
cordova build android
```

📱 APK tersimpan di: `cordova-app/platforms/android/app/build/outputs/apk/debug/app-debug.apk`

**Lihat [Quick Start Guide](docs/QUICKSTART.md) untuk panduan lengkap**

---

## 🛠️ Teknologi

<table>
<tr>
<td align="center" width="100">
<img src="https://nodejs.org/static/images/logo.svg" width="48" height="48" alt="Node.js" />
<br>Node.js
</td>
<td align="center" width="100">
<img src="https://expressjs.com/images/express-facebook-share.png" width="48" height="48" alt="Express" />
<br>Express
</td>
<td align="center" width="100">
<img src="https://www.mongodb.com/assets/images/global/leaf.png" width="48" height="48" alt="MongoDB" />
<br>MongoDB
</td>
<td align="center" width="100">
<img src="https://socket.io/images/logo.svg" width="48" height="48" alt="Socket.IO" />
<br>Socket.IO
</td>
<td align="center" width="100">
<img src="https://cordova.apache.org/static/img/cordova_bot.png" width="48" height="48" alt="Cordova" />
<br>Cordova
</td>
</tr>
</table>

---

## 📂 Struktur Project

```
student-attendance-system/
├── server/                  # Backend Node.js
│   ├── models/             # MongoDB Models
│   │   ├── User.js
│   │   ├── QRToken.js
│   │   └── Attendance.js
│   ├── public/             # Website Guru
│   │   ├── index.html      # Dashboard
│   │   ├── scan.html       # QR Scanner
│   │   └── absent.html     # Daftar Tidak Hadir
│   ├── server.js           # Main Server
│   ├── seed.js             # Data Seeder
│   └── package.json
│
├── cordova-app/            # Aplikasi Android
│   ├── www/                # Source Code
│   │   ├── index.html      # Login
│   │   ├── home.html       # QR Generator
│   │   ├── profile.html    # Profile
│   │   └── js/
│   │       └── config.js   # API Configuration
│   ├── config.xml
│   └── package.json
│
└── docs/                   # Dokumentasi
    ├── README.md           # Dokumentasi Lengkap
    ├── QUICKSTART.md       # Quick Start Guide
    └── API.md              # API Documentation
```

---

## 📚 Dokumentasi

- 📖 [Dokumentasi Lengkap](docs/README.md)
- ⚡ [Quick Start Guide](docs/QUICKSTART.md)
- 📡 [API Documentation](docs/API.md)

---

## 💾 Instalasi

### Prerequisites

- Node.js v18 atau lebih baru
- MongoDB Atlas account (free tier)
- Apache Cordova
- Android SDK (untuk build APK)

### Instalasi Detail

Lihat [Dokumentasi Lengkap](docs/README.md) untuk panduan instalasi step-by-step.

---

## 🔒 Keamanan

- ✅ Password di-hash dengan bcryptjs
- ✅ QR Token menggunakan UUID v4
- ✅ Token auto-expire setelah 15 menit
- ✅ Validasi server-side untuk semua request
- ✅ Rate limiting untuk generate QR
- ✅ CORS protection
- ✅ One-time use QR tokens

---

## 🎯 Roadmap

- [ ] Notifikasi push untuk siswa
- [ ] Laporan absensi bulanan (Excel export)
- [ ] Multi sekolah/kelas
- [ ] Absensi pulang
- [ ] Izin/sakit dengan upload surat
- [ ] Face recognition backup
- [ ] Parent dashboard
- [ ] Integrasi dengan LMS

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - *Initial work*

---

## 🙏 Acknowledgments

- Terima kasih untuk semua kontributor open source
- Icon dan assets dari berbagai sumber
- Inspirasi dari sistem absensi modern

---

## 📞 Support

Jika Anda menemukan bug atau punya pertanyaan:

1. 📖 Baca [dokumentasi lengkap](docs/README.md)
2. 🐛 Buka [issue](https://github.com/yourusername/student-attendance-system/issues)
3. 💬 Diskusi di [forum](https://github.com/yourusername/student-attendance-system/discussions)

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/student-attendance-system?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/student-attendance-system?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/student-attendance-system)

---

<div align="center">

**⭐ Jangan lupa beri star jika project ini membantu! ⭐**

Made with ❤️ for Indonesian schools

[⬆ back to top](#-sistem-absensi-siswa-berbasis-qr-code)

</div>
