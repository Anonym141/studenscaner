require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const dummyStudents = [
  {
    nis: '2024001',
    password: 'password123',
    nama: 'Ahmad Rizki',
    kelas: 'XI RPL',
    jurusan: 'Rekayasa Perangkat Lunak'
  },
  {
    nis: '2024002',
    password: 'password123',
    nama: 'Siti',
    kelas: 'XI RPL',
    jurusan: 'Rekayasa Perangkat Lunak'
  },
  {
    nis: '2024003',
    password: 'password123',
    nama: 'Budi',
    kelas: 'XI TKJ',
    jurusan: 'Teknik Komputer dan Jaringan'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    await User.deleteMany({});
    console.log('🗑️ Old users removed');

    const hashedUsers = await Promise.all(
      dummyStudents.map(async (student) => ({
        ...student,
        password: await bcrypt.hash(student.password, 10)
      }))
    );

    await User.insertMany(hashedUsers);
    console.log('✅ Dummy users inserted');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seedDatabase();
