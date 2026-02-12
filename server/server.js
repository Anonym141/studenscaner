require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');

// INIT APP (WAJIB PALING ATAS)
const app = express();

// MODELS
const User = require('./models/User');

// ROUTES
const qrRoutes = require('./routes/qr');

// ==================
// MIDDLEWARE
// ==================
app.use(cors());
app.use(express.json());

// ==================
// STATIC FRONTEND
// ==================
app.use(express.static(path.join(__dirname, 'public')));

// ==================
// ROUTES
// ==================
app.use('/qr', qrRoutes);

// ===== LOGIN API =====
app.post('/api/login', async (req, res) => {
  try {
    const { nis, password } = req.body;

    if (!nis || !password) {
      return res.status(400).json({
        message: 'NIS dan password wajib diisi'
      });
    }

    const user = await User.findOne({ nis });
    if (!user) {
      return res.status(401).json({
        message: 'NIS atau password salah'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: 'NIS atau password salah'
      });
    }

    res.json({
      success: true,
      message: 'Login berhasil',
      user: {
        nis: user.nis,
        nama: user.nama,
        kelas: user.kelas,
        jurusan: user.jurusan
      }
    });

  } catch (err) {
    console.error('LOGIN ERROR:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================
// DATABASE
// ==================
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// ==================
// START SERVER
// ==================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
