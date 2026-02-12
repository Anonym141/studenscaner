const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nis: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  nama: {
    type: String,
    required: true
  },
  kelas: String,
  jurusan: String
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
