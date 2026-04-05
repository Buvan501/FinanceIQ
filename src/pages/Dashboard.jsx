import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import { roundTo } from "../utils/helpers";
import SummaryCard from "../components/SummaryCard";
import SkeletonCard from "../components/SkeletonCard";
import EmptyState from "../components/EmptyState";
import BalanceLineChart from "../components/charts/BalanceLineChart";
import SpendingDonutChart from "../components/charts/SpendingDonutChart";

export default function Dashboard() {
  const { transactions, loading } = useContext(AppContext);

  const { summaryStats, balanceData, spendingData } = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return {
        summaryStats: { income: 0, expenses: 0, balance: 0, trend: null },
        balanceData: [],
        spendingData: [],
      };
    }

    // Calculate income and expenses
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    // Calculate trend (this month vs last month)
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const thisMonthTxns = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const lastMonthDate = new Date(currentYear, currentMonth - 1);
    const lastMonth = lastMonthDate.getMonth();
    const lastMonthYear = lastMonthDate.getFullYear();

    const lastMonthTxns = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
    });

    const thisMonthBalance =
      thisMonthTxns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0) -
      thisMonthTxns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    const lastMonthBalance =
      lastMonthTxns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0) -
      lastMonthTxns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    let trend = null;
    if (lastMonthBalance !== 0) {
      const percentChange = Math.round(
        ((thisMonthBalance - lastMonthBalance) / Math.abs(lastMonthBalance)) * 100
      );
      trend = {
        direction: thisMonthBalance > lastMonthBalance ? "up" : "down",
        percent: Math.abs(percentChange),
      };
    }

    // Generate balance chart data (last 6 months)
    const balanceChartData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - i, 1);
      const monthName = date.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      const monthTxns = transactions.filter((t) => {
        const d = new Date(t.date);
        return d.getMonth() === date.getMonth() && d.getFullYear() === date.getFullYear();
      });

      const monthBalance =
        monthTxns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0) -
        monthTxns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

      balanceChartData.push({ month: monthName, balance: monthBalance });
    }

    // Generate spending chart data (by category)
    const categoryExpenses = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
      });

    const spendingChartData = Object.entries(categoryExpenses).map(([category, value]) => ({
      name: category,
      value,
    }));

    return {
      summaryStats: { income, expenses, balance, trend },
      balanceData: balanceChartData,
      spendingData: spendingChartData,
    };
  }, [transactions]);

  if (!loading && transactions.length === 0) {
    return (
      <div className="animate-fadeIn px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Your financial overview</p>
        </div>
        <EmptyState message="No transactions yet. Switch to Admin role to add your first one." />
      </div>
    );
  }

  return (
    <div className="animate-fadeIn px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-10 animate-fadeIn">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-primaryDark dark:from-white dark:to-primary">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-light">Your financial overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 animate-fadeIn">
        <SummaryCard
          title="Total Balance"
          value={roundTo(summaryStats.balance)}
          accent="indigo"
          trend={summaryStats.trend}
        />
        <SummaryCard
          title="Total Income"
          value={roundTo(summaryStats.income)}
          accent="emerald"
        />
        <SummaryCard
          title="Total Expenses"
          value={roundTo(summaryStats.expenses)}
          accent="rose"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <>
            <SkeletonCard height="h-64" />
            <SkeletonCard height="h-64" />
          </>
        ) : (
          <>
            <BalanceLineChart data={balanceData} />
            <SpendingDonutChart data={spendingData} />
          </>
        )}
      </div>
    </div>
  );
}
