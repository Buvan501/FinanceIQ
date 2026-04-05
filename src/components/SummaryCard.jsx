import { formatCurrency } from '../utils/helpers';

export default function SummaryCard({ title, value, accent, trend }) {
  const borderColorMap = {
    indigo: "border-indigo-500",
    emerald: "border-emerald-500",
    rose: "border-rose-500",
  };

  const borderColor = borderColorMap[accent] || "border-indigo-500";

  return (
    <div
      className={`glass-card rounded-2xl border-l-[6px] ${borderColor} p-6 hover:-translate-y-2 group`}
    >
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {title}
      </p>
      <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-2">
        {formatCurrency(value)}
      </p>
      {trend && (
        <p
          className={`text-xs font-medium mt-2 flex items-center gap-1 ${
            trend.direction === "up"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-rose-600 dark:text-rose-400"
          }`}
        >
          <span>{trend.direction === "up" ? "↑" : "↓"}</span>
          <span>{trend.percent}%</span>
        </p>
      )}
    </div>
  );
}
