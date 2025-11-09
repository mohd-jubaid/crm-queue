import { Schema, model } from 'mongoose';

const JobLogSchema = new Schema({
  type: { type: String, required: true },
  refId: { type: String },
  payload: { type: Schema.Types.Mixed },
  status: { type: String, enum: ['queued','processing','completed','failed'], default: 'queued' },
  error: { type: String }
}, { timestamps: true });

export const JobLogModel = model('JobLog', JobLogSchema);
