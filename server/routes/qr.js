const express = require('express');
const router = express.Router();
const crypto = require('crypto');

router.post('/generate', async (req, res) => {
  const { nis } = req.body;

  if (!nis) {
    return res.status(400).json({
      success: false,
      message: 'NIS wajib'
    });
  }

  // QR TOKEN BEBAS
  const token_qr = `QR-${nis}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

  res.json({
    success: true,
    token_qr,
    expired_at: Date.now() + (15 * 60 * 1000) // 15 menit
  });
});

module.exports = router;
