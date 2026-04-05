import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import EmptyState from "../EmptyState";

export default function MonthlyBarChart({ data }) {
  if (!data || data.length === 0) {
    return <EmptyState message="No monthly data available." />;
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg border border-gray-100 dark:border-gray-800 p-6 h-72 transition-all duration-300">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Monthly Overview
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e5e7eb"
            className="dark:stroke-gray-700"
          />
          <XAxis
            dataKey="month"
            stroke="#6b7280"
            className="dark:stroke-gray-400"
            style={{ fontSize: "12px" }}
          />
          <YAxis
            stroke="#6b7280"
            className="dark:stroke-gray-400"
            style={{ fontSize: "12px" }}
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#f3f4f6" }}
            formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
          />
          <Legend wrapperStyle={{ paddingTop: "20px" }} />
          <Bar
            dataKey="income"
            fill="#10b981"
            isAnimationActive={true}
            name="Income"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="expenses"
            fill="#f43f5e"
            isAnimationActive={true}
            name="Expenses"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
