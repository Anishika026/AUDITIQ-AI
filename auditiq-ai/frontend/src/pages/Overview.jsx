import { useEffect, useState } from "react";
import { api } from "../api/client";
const CARDS = [["total", "Total Audits"], ["completed", "Completed"], ["pending", "Pending"], ["overdue", "Overdue"]];
export default function Overview() {
  const [stats, setStats] = useState(null); const [error, setError] = useState("");
  useEffect(() => { api("/api/dashboard/stats").then(setStats).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="text-red-600">{error}</p>;
  if (!stats) return <p className="text-slate-500">Loading…</p>;
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {CARDS.map(([k, label]) => (
        <div key={k} className="bg-white rounded-xl border p-5 shadow-sm">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-3xl font-semibold text-navy-800 mt-1">{stats[k]}</p>
        </div>
      ))}
    </div>
  );
}
