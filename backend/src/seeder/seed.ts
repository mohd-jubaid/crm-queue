import 'dotenv/config';
import { connectDB } from '../db/connection';
import { UserModel } from '../models/User';
import mongoose from 'mongoose';

async function main() {
  await connectDB();

  const user = new UserModel({
    email: 'admin@yopmail.com',
    password: 'Admin@123',
    role: 'admin',
  });
  await user.save();

  console.log('Seeded Admin:', user._id.toString(), 'user:', user.email);
  await mongoose.disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
