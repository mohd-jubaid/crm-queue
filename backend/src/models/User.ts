import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'client'], default: 'client' },
  clientId: {
    type: Schema.Types.ObjectId,
    ref: 'Client',
    required: function () {
      return this.role === "client";
    },
  }
}, { timestamps: true });

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

(UserSchema as any).methods.compare = function (pw: string) {
  return bcrypt.compare(pw, this.password);
};

export const UserModel = model('User', UserSchema);
