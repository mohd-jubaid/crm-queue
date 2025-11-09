import { Schema, model } from 'mongoose';

const LeadSchema = new Schema({
  clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true, index: true },
  data: { type: Map, of: Schema.Types.Mixed, default: {} },
  isDeleted: { type: Boolean, default: false, index: true },
}, { timestamps: true, minimize: false });

LeadSchema.index({ clientId: 1, createdAt: -1, isDeleted: 1 });

export const LeadModel = model('Lead', LeadSchema);
