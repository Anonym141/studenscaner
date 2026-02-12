const mongoose = require('mongoose');

const qrTokenSchema = new mongoose.Schema({
  nis: {
    type: String,
    required: true,
    ref: 'User'
  },
  token_qr: {
    type: String,
    required: true,
    unique: true
  },
  tanggal: {
    type: String, // Format: YYYY-MM-DD
    required: true
  },
  waktu_buat: {
    type: Date,
    default: Date.now
  },
  expired_at: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['aktif', 'kadaluarsa', 'terpakai'],
    default: 'aktif'
  },
  used: {
    type: Boolean,
    default: false
  }
});

// Index untuk efisiensi query
qrTokenSchema.index({ nis: 1, tanggal: 1 });
qrTokenSchema.index({ token_qr: 1 });
qrTokenSchema.index({ expired_at: 1 });

module.exports = mongoose.model('QRToken', qrTokenSchema);
