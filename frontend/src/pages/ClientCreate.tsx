import { useState } from "react";
import { api } from "../api/client";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ClientCreate() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const submit = async () => {
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    try {
      await api.post("/clients", {
        name,
        slug,
        email,
      });
      toast.success("Client created successfully!");
      navigate("/clients");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create client");
    }
  };

  return (
    <div className="container-page">
      <div className="card space-y-4">
        <h2 className="title">Create New Client</h2>

        <label className="block">
          <span className="label">Name *</span>
          <input
            className="input"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"));
            }}
            required
          />
        </label>

        <label className="block">
          <span className="label">Slug *</span>
          <input className="input" value={slug} onChange={(e) => setSlug(e.target.value)} required />
        </label>

        <label className="block">
          <span className="label">Email *</span>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <button className="btn-primary w-full" onClick={submit}>
          Save Client
        </button>
      </div>
    </div>
  );
}
