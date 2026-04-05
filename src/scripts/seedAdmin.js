/**
 * Creates the first admin user if none exist.
 * Usage: npm run seed
 * Optional env: SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_NAME
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Set MONGODB_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(uri);

  const count = await User.countDocuments();
  if (count > 0) {
    console.log('Users already exist; skipping seed.');
    await mongoose.disconnect();
    return;
  }

  const email = (process.env.SEED_ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';
  const fullName = process.env.SEED_ADMIN_NAME || 'System Admin';

  const passwordHash = await User.hashPassword(password);
  await User.create({
    email,
    passwordHash,
    fullName,
    role: 'admin',
    isActive: true,
  });

  console.log('Seeded admin user:', email);
  console.log('Default password (change immediately):', password);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
