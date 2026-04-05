import { Pencil, Trash2 } from "lucide-react";
import { formatDate, formatCurrency } from "../utils/helpers";
import EmptyState from "./EmptyState";

export default function TransactionTable({ transactions, onEdit, onDelete, role }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <EmptyState message="No transactions match your filters." />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Date
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Description
              </th>
              <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Type
              </th>
              <th className="text-right px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                Amount
              </th>
              {role === "admin" && (
                <>
                  <th className="text-center px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Edit
                  </th>
                  <th className="text-center px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Delete
                  </th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr
                key={txn.id}
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 hover:scale-[1.01]"
              >
                <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                  {formatDate(txn.date, 'numeric')}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300 max-w-[200px] truncate" title={txn.description}>
                  {txn.description}
                </td>
                <td className="px-6 py-4 text-sm text-left">
                  {txn.type === "income" ? (
                    <span className="inline-flex items-center justify-center bg-success/15 text-success rounded-full px-2.5 py-1 text-xs font-semibold">
                      Income
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center bg-danger/15 text-danger rounded-full px-2.5 py-1 text-xs font-semibold">
                      Expense
                    </span>
                  )}
                </td>
                <td
                  className={`px-6 py-4 text-sm font-semibold text-right ${
                    txn.type === "income"
                      ? "text-success"
                      : "text-danger"
                  }`}
                >
                  <div className="flex justify-between items-center w-[100px] ml-auto tabular-nums">
                    <span>₹</span>
                    <span>{txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </td>
                {role === "admin" && (
                  <>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onEdit(txn)}
                        className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 hover:scale-125 p-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-md"
                        aria-label="Edit transaction"
                      >
                        <Pencil size={18} />
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onDelete(txn.id)}
                        className="text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition-all duration-200 hover:scale-125 p-1 focus:outline-none focus:ring-2 focus:ring-rose-500 rounded-md"
                        aria-label="Delete transaction"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
