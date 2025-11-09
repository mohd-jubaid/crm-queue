import mongoose from 'mongoose';
import { config } from '../config';

export const connectDB = async () => {
  mongoose.set('strictQuery', false);
  await mongoose.connect(config.mongoUri);
};
