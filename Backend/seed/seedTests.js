const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Test = require('../models/Test');

dotenv.config();

const tests = [
  { name: 'CBC', price: 200 },
  { name: 'Sugar Test', price: 150 },
  { name: 'Lipid Profile', price: 350 }
];

async function seed(){
  await mongoose.connect(process.env.MONGO_URI);
  await Test.deleteMany({});
  await Test.insertMany(tests);
  console.log('Seeded tests');
  process.exit();
}

seed().catch(err => { console.error(err); process.exit(1); });
