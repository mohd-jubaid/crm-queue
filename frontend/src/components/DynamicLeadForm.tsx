import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

type FieldDef = {
  key: string;
  label: string;
  type: string;
  required?: boolean;
  options?: string[]
};

export const DynamicLeadForm: React.FC<{
  lead?: any;
  onSubmit: (payload: any) => Promise<void>
}> = ({ lead, onSubmit }) => {
  const [form, setForm] = useState<any>({ data: {} });
  const { clientConfig } = useAuth();
  const fields: FieldDef[] = clientConfig?.fieldDefs || [];

  useEffect(() => {
    if (lead) {
      setForm({ data: lead.data });
    } else {
      setForm({ data: {} });
    }
  }, [lead]);

  const change = (k: string, v: any) => setForm((f: any) => ({ ...f, data: { ...f.data, [k]: v } }));

  const renderField = (f: FieldDef) => {
    const v = form.data?.[f.key] ?? '';
    switch (f.type) {
      case 'select':
        return (
          <select className="input" value={v} onChange={e => change(f.key, e.target.value)} required={f.required}>
            <option value="">Select…</option>
            {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        );
      case 'number':
        return <input className="input" type="number" value={v} onChange={e => change(f.key, Number(e.target.value))} required={f.required} />;
      case 'date':
        return <input className="input" type="date" value={v ? String(v).slice(0, 10) : ''} onChange={e => change(f.key, e.target.value)} required={f.required} />;
      case 'email':
        return <input className="input" type="email" value={v} onChange={e => change(f.key, e.target.value)} required={f.required} />;
      case 'phone':
        return <input className="input" type="tel" value={v} onChange={e => change(f.key, e.target.value)} required={f.required} />;
      case 'boolean':
        return <input className="checkbox" type="checkbox" checked={!!v} onChange={e => change(f.key, e.target.checked)} />;
      default:
        return <input className="input" value={v} onChange={e => change(f.key, e.target.value)} required={f.required} />;
    }
  };

  return (
    <form className="space-y-4" onSubmit={async (e) => {
      e.preventDefault();
      await onSubmit(form);
      setForm({ data: {} });
    }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(f => (
          <label key={f.key} className="block">
            <span className="label">{f.label}{f.required && ' *'}</span>
            {renderField(f)}
          </label>
        ))}
      </div>
      <div className="flex gap-2 justify-end">
        <button className="btn-primary" type="submit">{lead ? 'Update' : 'Save'}</button>
      </div>
    </form>
  );
};