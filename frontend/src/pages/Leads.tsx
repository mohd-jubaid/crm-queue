import { useEffect, useState } from 'react';
import { LeadList } from '../components/LeadList';
import { DynamicLeadForm } from '../components/DynamicLeadForm';
import { api } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Leads() {
  const { clientConfig } = useAuth();
  const [editing, setEditing] = useState<any | null>(null);
  const [reload, setReload] = useState(false);
  const [fields, setFields] = useState<any[]>([]);

  useEffect(() => {
    setFields(clientConfig?.fieldDefs || []);
  }, [clientConfig]);


  const save = async (payload: any) => {
    if (editing) {
      await api.put(`/leads/${editing._id}`, payload);
      setEditing(null);
    } else {
      await api.post('/leads', payload);
      toast.success("Lead created successfully!");
    }
    setReload(prev => !prev);
  };

  return (
    <div className="container-page space-y-6">
      <div className="card">
        {fields.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-500 mb-4">No lead fields configured yet.</p>
            <Link to="/config" className="btn-primary">Configure Lead Fields</Link>
          </div>
        ) : (
          <>
            <h2 className="title">{editing ? "Edit" : "Create"} Lead</h2>
            <DynamicLeadForm
              lead={editing || undefined}
              onSubmit={save}
            />
          </>
        )}
      </div>
      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <h2 className="title">Leads</h2>
          <Link to="/config" className="btn-primary"> Configure Lead Fields </Link>
        </div>
        <LeadList onEdit={setEditing} reload={reload} />
      </div>
    </div>
  );
}