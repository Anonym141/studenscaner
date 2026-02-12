# 📡 API Documentation - StudentDB

Base URL: `http://localhost:3000` (development)
Production: `https://your-server-url.com`

---

## 🔐 Authentication

### Login Siswa
**Endpoint:** `POST /api/login`

**Request Body:**
```json
{
  "nis": "2024001",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "nis": "2024001",
    "nama": "Ahmad Rizki",
    "kelas": "XII RPL 1",
    "jurusan": "Rekayasa Perangkat Lunak"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "NIS atau password salah"
}
```

---

## 👤 Profile

### Get Student Profile
**Endpoint:** `GET /api/profile/:nis`

**Parameters:**
- `nis` (string) - Nomor Induk Siswa

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "nis": "2024001",
    "nama": "Ahmad Rizki",
    "kelas": "XII RPL 1",
    "jurusan": "Rekayasa Perangkat Lunak"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Siswa tidak ditemukan"
}
```

---

## 📱 QR Code

### Generate QR Code
**Endpoint:** `POST /api/generate-qr`

**Request Body:**
```json
{
  "nis": "2024001"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "QR Code berhasil dibuat",
  "data": {
    "token": "550e8400-e29b-41d4-a716-446655440000",
    "expired_at": "2024-02-03T07:15:00.000Z",
    "expires_in_minutes": 15,
    "remaining_generates": 1
  }
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Maksimal generate QR 2x per hari. Coba lagi besok."
}
```

**Error Response (403) - Already Attended:**
```json
{
  "success": false,
  "message": "Anda sudah melakukan absensi hari ini"
}
```

---

### Scan QR Code (Validasi)
**Endpoint:** `POST /api/scan-qr`

**Request Body:**
```json
{
  "token": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Absensi berhasil dicatat",
  "data": {
    "nis": "2024001",
    "nama": "Ahmad Rizki",
    "kelas": "XII RPL 1",
    "waktu": "07:10:30"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "QR Code tidak valid"
}
```

**Error Response (403) - Already Used:**
```json
{
  "success": false,
  "message": "QR Code sudah pernah digunakan"
}
```

**Error Response (403) - Expired:**
```json
{
  "success": false,
  "message": "QR Code sudah kadaluarsa"
}
```

---

## 📊 Attendance

### Get Today's Attendance
**Endpoint:** `GET /api/attendance/today`

**Success Response (200):**
```json
{
  "success": true,
  "total": 3,
  "data": [
    {
      "_id": "65c1234567890abcdef12345",
      "nis": "2024001",
      "nama": "Ahmad Rizki",
      "kelas": "XII RPL 1",
      "jurusan": "Rekayasa Perangkat Lunak",
      "waktu_scan": "2024-02-03T07:10:00.000Z",
      "tanggal": "2024-02-03",
      "status": "hadir",
      "token_used": "550e8400-e29b-41d4-a716-446655440000"
    }
  ]
}
```

---

### Get Absent Students
**Endpoint:** `GET /api/attendance/absent`

**Success Response (200):**
```json
{
  "success": true,
  "total": 2,
  "data": [
    {
      "_id": "65c1234567890abcdef12346",
      "nis": "2024004",
      "nama": "Dewi Lestari",
      "kelas": "XII MM 1",
      "jurusan": "Multimedia"
    },
    {
      "_id": "65c1234567890abcdef12347",
      "nis": "2024005",
      "nama": "Eko Prasetyo",
      "kelas": "XII RPL 2",
      "jurusan": "Rekayasa Perangkat Lunak"
    }
  ]
}
```

---

### Get All Students
**Endpoint:** `GET /api/students`

**Success Response (200):**
```json
{
  "success": true,
  "total": 5,
  "data": [
    {
      "_id": "65c1234567890abcdef12345",
      "nis": "2024001",
      "nama": "Ahmad Rizki",
      "kelas": "XII RPL 1",
      "jurusan": "Rekayasa Perangkat Lunak",
      "createdAt": "2024-02-01T10:00:00.000Z"
    }
  ]
}
```

---

## 🔌 WebSocket Events (Socket.IO)

### Connect to Socket
```javascript
const socket = io('http://localhost:3000');

socket.on('connect', () => {
  console.log('Connected to server');
});
```

### Listen for New Attendance
**Event:** `new-attendance`

**Payload:**
```json
{
  "nis": "2024001",
  "nama": "Ahmad Rizki",
  "kelas": "XII RPL 1",
  "jurusan": "Rekayasa Perangkat Lunak",
  "waktu_scan": "2024-02-03T07:10:00.000Z",
  "status": "hadir"
}
```

**Usage:**
```javascript
socket.on('new-attendance', (data) => {
  console.log('New attendance:', data);
  // Update UI
});
```

---

## 🧪 Testing dengan cURL

### Test Login
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024001","password":"password123"}'
```

### Test Generate QR
```bash
curl -X POST http://localhost:3000/api/generate-qr \
  -H "Content-Type: application/json" \
  -d '{"nis":"2024001"}'
```

### Test Scan QR
```bash
curl -X POST http://localhost:3000/api/scan-qr \
  -H "Content-Type: application/json" \
  -d '{"token":"your-token-here"}'
```

### Test Get Profile
```bash
curl http://localhost:3000/api/profile/2024001
```

### Test Get Attendance Today
```bash
curl http://localhost:3000/api/attendance/today
```

### Test Get Absent Students
```bash
curl http://localhost:3000/api/attendance/absent
```

---

## 📝 Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Missing required fields |
| 401 | Unauthorized | Invalid credentials |
| 403 | Forbidden | Action not allowed (max limit, expired, etc) |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

---

## 🔒 Security Notes

1. **Password Hashing:** Passwords are hashed using bcryptjs with salt rounds of 10
2. **Token Generation:** QR tokens use UUID v4 for uniqueness
3. **Expiration:** Tokens automatically expire after 15 minutes
4. **Rate Limiting:** Maximum 2 QR generations per student per day
5. **One-time Use:** QR tokens can only be used once
6. **CORS:** Enabled for cross-origin requests

---

## 🚀 Rate Limits

| Endpoint | Limit | Per |
|----------|-------|-----|
| /api/generate-qr | 2 | Day (per student) |
| All other endpoints | No limit | - |

---

## 💡 Best Practices

1. **Always handle errors** properly in your client applications
2. **Cache user data** locally to reduce API calls
3. **Use Socket.IO** for real-time updates instead of polling
4. **Implement retry logic** for failed network requests
5. **Validate QR codes** before scanning to avoid unnecessary API calls
6. **Clear expired data** from local storage regularly

---

## 📞 Support

For API issues or questions:
1. Check server logs for errors
2. Verify request format matches documentation
3. Ensure MongoDB connection is active
4. Check environment variables configuration
