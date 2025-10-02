const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const User = require('../models/User');
const Test = require('../models/Test');
const Report = require('../models/Report');

// sample data
const users = [
  { name: 'Alice Patient', email: 'alice@example.com', password: 'password123', role: 'patient' },
  { name: 'Dr. Bob', email: 'bob@example.com', password: 'password123', role: 'doctor' },
  { name: 'Admin', email: 'admin@example.com', password: 'password123', role: 'admin' }
];

const tests = [
  { name: 'CBC', price: 200 },
  { name: 'Lipid Profile', price: 350 },
  { name: 'Blood Sugar', price: 150 }
];

async function seed(){
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB for seeding');

  // Users: keep simple - depending on User model hashing
  try {
    await User.deleteMany({});
    for (let u of users){
      const user = new User({
        name: u.name, email: u.email, password: u.password, role: u.role
      });
      await user.save();
    }
    console.log('Seeded users');
  } catch(e){ console.error('User seed error', e); }

  try {
    await Test.deleteMany({});
    await Test.insertMany(tests);
    console.log('Seeded tests');
  } catch(e){ console.error('Test seed error', e); }

  // Reports sample
  try {
    await Report.deleteMany({});
    await Report.create({ title: 'Sample Report', fileUrl: '', uploadedBy: null });
    console.log('Seeded reports');
  } catch(e){ console.error('Report seed error', e); }

  console.log('Done seeding');
  process.exit();
}

seed().catch(err => { console.error(err); process.exit(1); });
