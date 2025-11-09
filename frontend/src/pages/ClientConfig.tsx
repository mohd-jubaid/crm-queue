import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ClientConfig() {
  const { auth, clientConfig, refreshClientConfig } = useAuth();
  const clientId = auth.clientId;

  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (clientConfig?.fieldDefs) {
      setFields(clientConfig.fieldDefs);
      setLoading(false);
    }
  }, [clientConfig]);

  const addField = () => {
    setFields((prev) => [
      ...prev,
      { key: "", label: "", type: "text", required: false, options: [] },
    ]);
  };

  const updateField = (idx: number, key: string, value: any) => {
    const updated = [...fields];
    updated[idx][key] = value;
    setFields(updated);
  };

  const removeField = (idx: number) => {
    setFields(fields.filter((_, i) => i !== idx));
  };

  const save = async () => {
    try {
      await api.patch(`/clients/${clientId}/config`, { fieldDefs: fields });
      await refreshClientConfig();
      toast.success("Fields updated successfully!");

      navigate("/");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update fields");
    }
  };

  if (loading)
    return <div className="text-center py-10 text-gray-500">Loading...</div>;

  return (
    <div className="container-page">
      <div className="card space-y-4">

        <h2 className="title mb-4">Lead Field Definitions</h2>

        <button className="btn-primary" onClick={addField}>
          + Add Field
        </button>

        {fields.map((f, idx) => (
          <div key={idx} className="border p-3 rounded-xl mb-3">

            <div className="grid grid-cols-3 gap-3">
              <input
                className="input"
                placeholder="field key (eg: email)"
                value={f.key}
                onChange={(e) => updateField(idx, "key", e.target.value)}
              />

              <input
                className="input"
                placeholder="Label (eg: Email Address)"
                value={f.label}
                onChange={(e) => updateField(idx, "label", e.target.value)}
              />

              <select
                className="input"
                value={f.type}
                onChange={(e) => updateField(idx, "type", e.target.value)}
              >
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="number">Number</option>
                <option value="select">Dropdown</option>
                <option value="date">Date</option>
                <option value="phone">Phone</option>
                <option value="boolean">Checkbox</option>
              </select>
            </div>

            {f.type === "select" && (
              <input
                className="input mt-2"
                placeholder="Comma separated options (Hot, Warm, Cold)"
                value={f.options?.join(",")}
                onChange={(e) => updateField(idx, "options", e.target.value.split(","))}
              />
            )}

            <label className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={f.searchable ?? true}
                onChange={(e) => updateField(idx, "searchable", e.target.checked)}
              />
              Searchable field
            </label>

            <label className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={f.required}
                onChange={(e) => updateField(idx, "required", e.target.checked)}
              />
              Required field
            </label>

            <button className="btn mt-2" onClick={() => removeField(idx)}>
              Remove Field
            </button>
          </div>
        ))}

        <button className="btn-primary w-full" onClick={save}>
          Save Changes
        </button>
      </div>
    </div>
  );
}
