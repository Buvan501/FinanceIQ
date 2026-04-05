import { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";

export default function TransactionForm({ onClose, editingTxn }) {
  const { addTransaction, editTransaction } = useContext(AppContext);
  const categories = ["Food", "Rent", "Transport", "Entertainment", "Health", "Salary", "Freelance"];

  const [form, setForm] = useState({
    description: "",
    category: "Food",
    type: "expense",
    amount: "",
    date: "",
  });

  const [errors, setErrors] = useState({});

  // Pre-fill form if editing
  useEffect(() => {
    if (editingTxn) {
      setForm({
        description: editingTxn.description,
        category: editingTxn.category,
        type: editingTxn.type,
        amount: editingTxn.amount,
        date: editingTxn.date,
      });
    }
  }, [editingTxn]);

  const validate = () => {
    const newErrors = {};

    if (!form.description || form.description.trim().length < 2) {
      newErrors.description = "Description is required (min 2 characters)";
    }

    if (!form.amount || parseFloat(form.amount) <= 0) {
      newErrors.amount = "Amount must be greater than zero";
    }

    if (!form.date) {
      newErrors.date = "Please select a date";
    }

    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate > today) {
      newErrors.date = "Date cannot be in the future";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const txnData = {
      description: form.description.trim(),
      category: form.category,
      type: form.type,
      amount: parseFloat(form.amount),
      date: form.date,
    };

    if (editingTxn) {
      editTransaction(editingTxn.id, txnData);
    } else {
      addTransaction(txnData);
    }

    onClose();
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-2xl transform transition-all duration-300 scale-100">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          {editingTxn ? "Edit Transaction" : "Add Transaction"}
        </h2>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="e.g., Grocery Store"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
          />
          {errors.description && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 animate-pulse">{errors.description}</p>
          )}
        </div>

        {/* Category */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Type - Radio Pills */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Type
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => handleChange("type", "income")}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                form.type === "income"
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Income
            </button>
            <button
              onClick={() => handleChange("type", "expense")}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                form.type === "expense"
                  ? "bg-rose-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Amount (₹)
          </label>
          <input
            type="number"
            value={form.amount}
            onChange={(e) => handleChange("amount", e.target.value)}
            placeholder="0.00"
            min="0.01"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
          />
          {errors.amount && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 animate-pulse">{errors.amount}</p>
          )}
        </div>

        {/* Date */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
            max={today}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
          />
          {errors.date && (
            <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 animate-pulse">{errors.date}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            {editingTxn ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
