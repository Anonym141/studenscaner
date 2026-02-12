require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');

const User = require('./models/User');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', async (req, res) => {
  const { nis, password } = req.body;

  const user = await User.findOne({ nis });
  if (!user) {
    return res.status(401).json({ message: 'NIS atau password salah' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'NIS atau password salah' });
  }

  res.json({
    message: 'Login berhasil',
    user: {
      nis: user.nis,
      nama: user.nama,
      kelas: user.kelas,
      jurusan: user.jurusan
    }
  });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error(err));

module.exports = app;
