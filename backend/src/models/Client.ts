import { Schema, model } from 'mongoose';

export type FieldType = 'text' | 'number' | 'phone' | 'email' | 'select' | 'date' | 'boolean';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  searchable?: boolean;
}

const FieldDefSchema = new Schema<FieldDef>({
  key: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, required: true, enum: ['text','number','phone','email','select','date','boolean'] },
  required: { type: Boolean, default: false },
  options: [{ type: String }],
  searchable: { type: Boolean, default: true }
}, { _id: false });

const ClientSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  fieldDefs: { type: [FieldDefSchema], default: [] },
}, { timestamps: true });

export const ClientModel = model('Client', ClientSchema);
