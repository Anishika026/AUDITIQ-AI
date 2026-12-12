import { useState } from "react";
import { LogOut } from "lucide-react";
import Login from "./pages/Login";
import Overview from "./pages/Overview";
import Placeholder from "./pages/Placeholder";
import { NAV } from "./context/nav";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [page, setPage] = useState("Overview");
  if (!user) return <Login onLogin={setUser} />;
  const items = NAV.filter((n) => n.roles.includes(user.role));
  const logout = () => { localStorage.clear(); setUser(null); };
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-navy-900 text-slate-300 flex flex-col">
        <div className="p-5 text-white font-bold text-lg">AUDITIQ <span className="text-accent">AI</span></div>
        <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
          {items.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setPage(label)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left ${page === label ? "bg-navy-700 text-white" : "hover:bg-navy-800"}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="m-3 flex items-center gap-2 text-sm px-3 py-2 hover:text-white"><LogOut size={16} /> Sign out</button>
      </aside>
      <main className="flex-1 p-6">
        <header className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-navy-800">{page}</h2>
          <span className="text-sm text-slate-500">{user.name} · {user.role}</span>
        </header>
        {page === "Overview" ? <Overview /> : <Placeholder title={page} />}
      </main>
    </div>
  );
}
