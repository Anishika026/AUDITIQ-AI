import { useState } from "react";
import { login } from "../api/client";
export default function Login({ onLogin }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setError("");
    if (!email || !password) return setError("Email and password are required");
    try { onLogin(await login(email, password)); } catch (err) { setError(err.message); }
  };
  return (
    <div className="min-h-screen grid place-items-center bg-navy-900 p-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-xl p-8 shadow-xl space-y-4">
        <h1 className="text-2xl font-bold text-navy-800">AUDITIQ <span className="text-accent">AI</span></h1>
        <p className="text-sm text-slate-500">Agentic AI Powered Digital Audit Management</p>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <input className="w-full border rounded-lg px-3 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-accent text-white rounded-lg py-2 font-medium hover:bg-blue-600">Sign in</button>
      </form>
    </div>
  );
}
