import { FieldDef } from '../models/Client';

export function validateDynamicData(fieldDefs: FieldDef[], data: Record<string, unknown>) {
  const errors: string[] = [];
  const defsByKey = new Map(fieldDefs.map(d => [d.key, d] as const));
  for (const def of fieldDefs) {
    const v = (data as any)[def.key];
    if (def.required && (v === undefined || v === null || v === '')) {
      errors.push(`${def.label} is required`);
    }
    if (v !== undefined && v !== null) {
      console.log("typeof v", typeof v)
      switch (def.type) {
        case 'number': if (typeof v !== 'number') errors.push(`${def.label} must be number`); break;
        case 'email': if (typeof v !== 'string' || !/.+@.+\..+/.test(v)) errors.push(`${def.label} must be valid email`); break;
        case 'phone': if (typeof v !== 'string' || v.length < 7) errors.push(`${def.label} must be valid phone`); break;
        case 'date': if (isNaN(new Date(String(v)).getTime())) errors.push(`${def.label} must be date`); break;
        case 'select': if (!def.options?.includes(String(v))) errors.push(`${def.label} must be one of ${def.options?.join(', ')}`); break;
      }
    }
  }

  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data || {})) {
    if (defsByKey.has(k)) clean[k] = v;
  }

  return { errors, clean };
}
