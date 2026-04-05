import { useContext } from "react";
import { Shield } from "lucide-react";
import { AppContext } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="flex items-center gap-2">
      <Shield size={16} className="text-primaryDark dark:text-primary" />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}
