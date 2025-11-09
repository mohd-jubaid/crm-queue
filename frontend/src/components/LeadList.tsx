import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Pagination } from "./Pagination";
import { useAuth } from "../contexts/AuthContext";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

export const LeadList: React.FC<{
  onEdit: (lead: any) => void;
  reload: boolean;
}> = ({ onEdit, reload }) => {
  const { clientConfig } = useAuth();

  const [items, setItems] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});

  const searchableFields = clientConfig?.fieldDefs?.filter((f: any) => f.searchable) || [];

  const load = async () => {
    const params: any = {
      page,
      limit,
      q,
      ...filters,
    };

    const { data } = await api.get("/leads", { params });
    setItems(data.items);
    setTotal(data.total);
  };

  const handleDelete = async (id: string) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This lead will be moved to deleted items.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      await api.delete(`/leads/${id}`);
      toast.success("Lead has been deleted.");
      load();
    }
  };


  useEffect(() => {
    load();
  }, [page, limit, q, filters, reload]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2 items-center overflow-x-auto pb-2">
        <input
          className="input"
          placeholder="Global Search..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {searchableFields
          .map((f: any) => (
            <input
              key={f.key}
              className="input"
              placeholder={`Filter by ${f.label}`}
              value={filters[f.key] || ""}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  [f.key]: e.target.value,
                }))
              }
            />
          ))}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">Created</th>
            <th className="p-2">Fields</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {items.map((l) => (
            <tr key={l._id} className="border-b">
              <td className="p-2">{new Date(l.createdAt).toLocaleString()}</td>
              <td className="p-2">
                {Object.entries(l.data || {}).map(([k, v]) => (
                  <span
                    key={k}
                    className="mr-2 inline-block bg-gray-100 px-2 py-1 rounded"
                  >
                    {k}: {String(v)}
                  </span>
                ))}
              </td>
              <td className="p-2 flex gap-2">
                <button className="btn" onClick={() => onEdit(l)}>Edit</button>
                <button className="btn bg-red-500 text-white hover:bg-red-600"
                  onClick={() => handleDelete(l._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        total={total}
        page={page}
        limit={limit}
        onPage={setPage}
        onLimit={setLimit}
      />
    </div>
  );
};
