import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import EmptyState from "../components/EmptyState";
import SummaryCard from "../components/SummaryCard";
import MonthlyBarChart from "../components/charts/MonthlyBarChart";

export default function Insights() {
  const { transactions } = useContext(AppContext);

  const { topCategory, monthlyData, insight1, insight2, insight3 } = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return {
        topCategory: null,
        monthlyData: [],
        insight1: null,
        insight2: null,
        insight3: null,
      };
    }

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Calculate top spending category
    const categoryExpenses = {};
    let totalExpenses = 0;

    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
        totalExpenses += t.amount;
      });

    let topCategoryData = null;
    if (Object.keys(categoryExpenses).length > 0) {
      const topCat = Object.entries(categoryExpenses).sort(([, a], [, b]) => b - a)[0];
      const percent = totalExpenses > 0 ? Math.round((topCat[1] / totalExpenses) * 100) : 0;
      topCategoryData = {
        name: topCat[0],
        amount: topCat[1],
        percent,
      };
    }

    // Generate monthly data (last 3 months)
    const monthlyChartData = [];
    for (let i = 2; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - i, 1);
      const monthName = date.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      const monthTxns = transactions.filter((t) => {
        const d = new Date(t.date);
        return d.getMonth() === date.getMonth() && d.getFullYear() === date.getFullYear();
      });

      const monthIncome = monthTxns
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0);

      const monthExpenses = monthTxns
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + t.amount, 0);

      monthlyChartData.push({ month: monthName, income: monthIncome, expenses: monthExpenses });
    }

    // Insight 1: Top expense this month
    const thisMonthTxns = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const thisMonthExpenses = {};
    thisMonthTxns
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        thisMonthExpenses[t.category] = (thisMonthExpenses[t.category] || 0) + t.amount;
      });

    let insight1Text = null;
    if (Object.keys(thisMonthExpenses).length > 0) {
      const topThisMonth = Object.entries(thisMonthExpenses).sort(([, a], [, b]) => b - a)[0];
      insight1Text = `Your top expense this month is ${topThisMonth[0]} at ₹${topThisMonth[1].toLocaleString("en-IN")}`;
    }

    // Insight 2: Compare this month vs last month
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

    let insight2Text = "Not enough data to compare months";
    if (lastMonthBalance !== 0) {
      const diff = thisMonthBalance - lastMonthBalance;
      const percentChange = Math.round((Math.abs(diff) / Math.abs(lastMonthBalance)) * 100);
      if (diff > 0) {
        insight2Text = `You saved ${percentChange}% more than last month`;
      } else {
        insight2Text = `You spent ${percentChange}% more than last month`;
      }
    }

    // Insight 3: Average monthly expense
    const totalExpensesAll = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);

    const uniqueMonths = new Set();
    transactions.forEach((t) => {
      const d = new Date(t.date);
      uniqueMonths.add(`${d.getFullYear()}-${d.getMonth()}`);
    });

    const avgMonthlyExpense =
      uniqueMonths.size > 0 ? Math.round(totalExpensesAll / uniqueMonths.size * 100) / 100 : 0;
    const insight3Text = `Your average monthly expense is ₹${avgMonthlyExpense.toLocaleString("en-IN")}`;

    return {
      topCategory: topCategoryData,
      monthlyData: monthlyChartData,
      insight1: insight1Text,
      insight2: insight2Text,
      insight3: insight3Text,
    };
  }, [transactions]);

  if (!transactions || transactions.length === 0) {
    return (
      <div className="animate-fadeIn px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        <div className="mb-10 animate-fadeIn">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-primaryDark dark:from-white dark:to-primary">Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-light">Understand your spending patterns</p>
        </div>
        <EmptyState message="Add some transactions to see your insights." />
      </div>
    );
  }

  return (
    <div className="animate-fadeIn px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-10 animate-fadeIn">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-primaryDark dark:from-white dark:to-primary">Insights</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-light">Understand your spending patterns</p>
      </div>

      {/* Top Spending Category Card */}
      {topCategory && (
        <div className="glass-card rounded-2xl border-l-[6px] border-l-warning p-6 mb-8 hover:-translate-y-2 group max-w-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Top Spending Category
          </p>
          <p className="text-2xl font-semibold text-slate-900 dark:text-white mt-2">
            {topCategory.name}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            ₹{topCategory.amount.toLocaleString("en-IN")} ({topCategory.percent}% of total expenses)
          </p>
        </div>
      )}

      {/* Monthly Chart */}
      <div className="mb-8 animate-fadeIn">
        <MonthlyBarChart data={monthlyData} />
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl border-l-[6px] border-l-primary p-6 hover:-translate-y-2 group">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Top Expense This Month
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 font-medium">
            {insight1 || "No expenses this month"}
          </p>
        </div>

        <div className="glass-card rounded-2xl border-l-[6px] border-l-success p-6 hover:-translate-y-2 group">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Month-over-Month
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 font-medium">{insight2}</p>
        </div>

        <div className="glass-card rounded-2xl border-l-[6px] border-l-danger p-6 hover:-translate-y-2 group">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Average Monthly Expense
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 font-medium">{insight3}</p>
        </div>
      </div>
    </div>
  );
}
