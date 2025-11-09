import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function ClientList() {
  const [clients, setClients] = useState<any[]>([]);

  const load = async () => {
    try {
      const res = await api.get("/clients");
      setClients(res.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load clients");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container-page">
      <div className="card space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="title">Clients</h2>
          <Link to="/clients/create" className="btn-primary">+ Create Client</Link>
        </div>

        <table className="w-full text-sm border rounded-xl">
          <thead>
            <tr className="bg-gray-100 uppercase text-left border-b">
              <th className="p-3">Client Name</th>
              <th className="p-3">Slug</th>
              <th className="p-3">Fields</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.slug}</td>
                <td className="p-3">
                  {c.fieldDefs?.map((f: any) => (
                    <span
                      key={f.key}
                      className="bg-gray-100 px-2 py-1 rounded text-xs mr-1 inline-block"
                    >
                      {f.label} ({f.type})
                    </span>
                  ))}
                </td>
              </tr>
            ))}

            {clients.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-6 text-gray-500">
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
