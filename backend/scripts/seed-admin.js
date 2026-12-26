import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { User } from '../src/models/index.js';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12)
  throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of 12+ characters in .env');
await connectDB();
await User.updateOne({ email: ADMIN_EMAIL.toLowerCase() },
  { passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12), role: 'superadmin' }, { upsert: true });
console.log('Admin ready');
await mongoose.disconnect();
