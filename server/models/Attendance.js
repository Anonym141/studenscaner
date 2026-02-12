const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  nis: {
    type: String,
    required: true,
    ref: 'User'
  },
  nama: {
    type: String,
    required: true
  },
  kelas: {
    type: String,
    required: true
  },
  jurusan: {
    type: String,
    required: true
  },
  waktu_scan: {
    type: Date,
    default: Date.now
  },
  tanggal: {
    type: String, // Format: YYYY-MM-DD
    required: true
  },
  status: {
    type: String,
    enum: ['hadir', 'tidak_hadir', 'terlambat'],
    default: 'hadir'
  },
  token_used: {
    type: String,
    required: true
  }
});

// Index untuk efisiensi query
attendanceSchema.index({ nis: 1, tanggal: 1 });
attendanceSchema.index({ tanggal: 1 });

// Pastikan satu siswa hanya bisa absen sekali per hari
attendanceSchema.index({ nis: 1, tanggal: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
