import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import EmptyState from "../EmptyState";

export default function SpendingDonutChart({ data }) {
  if (!data || data.length === 0) {
    return <EmptyState message="No expense data available." />;
  }

  const COLORS = ["#6366f1", "#10b981", "#f43f5e", "#f59e0b", "#3b82f6"];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg border border-gray-100 dark:border-gray-800 p-6 h-64 transition-all duration-300">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Spending by Category
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#f3f4f6" }}
            formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => (
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
