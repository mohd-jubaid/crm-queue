import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e: any) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      toast.success("Logged in successfully!");
      if (data.role === "admin") navigate("/clients");
      else navigate("/");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="h-screen grid place-items-center">
      <form className="card w-[360px]" onSubmit={submit}>
        <h1 className="title">Login</h1>
        <input
          className="input"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          className="input"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          required
        />
        <button className="btn-primary w-full mt-3" type="submit">Sign in</button>
      </form>
    </div>
  );
}