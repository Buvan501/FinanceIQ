import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Toast() {
  const { toast } = useContext(AppContext);

  if (!toast) return null;

  const bgColor =
    toast.variant === "success" ? "bg-emerald-600" : "bg-rose-600";

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg text-white text-sm font-medium shadow-lg transition-all duration-300 opacity-100 animate-fadeIn scale-100 transform ${bgColor}`}
    >
      {toast.message}
    </div>
  );
}
