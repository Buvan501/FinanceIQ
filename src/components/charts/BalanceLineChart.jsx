import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import EmptyState from "../EmptyState";

export default function BalanceLineChart({ data }) {
  if (!data || data.length === 0) {
    return <EmptyState message="No balance data to display." />;
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg border border-gray-100 dark:border-gray-800 p-6 h-64 transition-all duration-300">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Balance Trend
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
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
            formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Balance"]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            dot={{ fill: "#6366f1", r: 5 }}
            activeDot={{ r: 7 }}
            isAnimationActive={true}
            name="Net Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
