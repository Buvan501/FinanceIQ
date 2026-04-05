/**
 * Helper utilities for Finance Dashboard
 */

/**
 * Format currency value to Indian Rupee format
 * @param {number} value - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value) => {
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format date to readable format
 * @param {string} dateStr - ISO date string
 * @param {string} format - Format type: 'short', 'long', 'numeric'
 * @returns {string} Formatted date
 */
export const formatDate = (dateStr, format = 'short') => {
  const date = new Date(dateStr);
  const options = {
    short: { month: 'short', day: 'numeric', year: '2-digit' },
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
    numeric: { day: '2-digit', month: '2-digit', year: 'numeric' },
  };
  
  return date.toLocaleDateString('en-IN', options[format] || options.short);
};

/**
 * Calculate percentage change between two values
 * @param {number} current - Current value
 * @param {number} previous - Previous value
 * @returns {object} Percentage change with direction
 */
export const calculatePercentageChange = (current, previous) => {
  if (previous === 0) return { percent: 0, direction: 'neutral' };
  
  const change = ((current - previous) / Math.abs(previous)) * 100;
  return {
    percent: Math.abs(Math.round(change)),
    direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
  };
};

/**
 * Generate unique ID
 * @returns {string} Unique identifier
 */
export const generateId = () => {
  return `txn_${Date.now()}`;
};

/**
 * Get month name from date
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Month name
 */
export const getMonthName = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};

/**
 * Get short month name (e.g., "Jan", "Feb")
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Short month name
 */
export const getShortMonthName = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
};

/**
 * Calculate total for array of transactions
 * @param {array} transactions - Array of transaction objects
 * @param {string} key - Key to sum (usually 'amount')
 * @returns {number} Total amount
 */
export const calculateTotal = (transactions, key = 'amount') => {
  return transactions.reduce((sum, item) => sum + (item[key] || 0), 0);
};

/**
 * Group transactions by category
 * @param {array} transactions - Array of transaction objects
 * @returns {object} Grouped transactions by category
 */
export const groupByCategory = (transactions) => {
  return transactions.reduce((groups, txn) => {
    const category = txn.category || 'Uncategorized';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(txn);
    return groups;
  }, {});
};

/**
 * Group transactions by month
 * @param {array} transactions - Array of transaction objects
 * @returns {object} Grouped transactions by month
 */
export const groupByMonth = (transactions) => {
  return transactions.reduce((groups, txn) => {
    const date = new Date(txn.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!groups[monthKey]) {
      groups[monthKey] = [];
    }
    groups[monthKey].push(txn);
    return groups;
  }, {});
};

/**
 * Check if date is today
 * @param {string} dateStr - ISO date string
 * @returns {boolean}
 */
export const isToday = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if date is within current month
 * @param {string} dateStr - ISO date string
 * @returns {boolean}
 */
export const isCurrentMonth = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  return (
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Get date range for last N months
 * @param {number} months - Number of months to go back
 * @returns {object} Start and end dates
 */
export const getDateRange = (months = 3) => {
  const end = new Date();
  const start = new Date();
  start.setMonth(start.getMonth() - months + 1);
  start.setDate(1);
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  };
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validate amount (must be positive number)
 * @param {number} amount - Amount to validate
 * @returns {boolean}
 */
export const isValidAmount = (amount) => {
  return !isNaN(amount) && amount > 0;
};

/**
 * Debounce function for performance optimization
 * @param {function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {function} Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function for performance optimization
 * @param {function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {function} Throttled function
 */
export const throttle = (func, limit = 300) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Filter transactions by date range
 * @param {array} transactions - Array of transactions
 * @param {string} fromDate - Start date (YYYY-MM-DD)
 * @param {string} toDate - End date (YYYY-MM-DD)
 * @returns {array} Filtered transactions
 */
export const filterByDateRange = (transactions, fromDate, toDate) => {
  if (!fromDate || !toDate) return transactions;
  
  const from = new Date(fromDate);
  const to = new Date(toDate);
  
  return transactions.filter((txn) => {
    const date = new Date(txn.date);
    return date >= from && date <= to;
  });
};

/**
 * Export data to CSV
 * @param {array} data - Array of objects to export
 * @param {string} filename - Output filename
 */
export const exportToCSV = (data, filename = 'export.csv') => {
  if (!data || data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((header) => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',')
          ? `"${value}"`
          : value;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
};

/**
 * Calculate average of numbers
 * @param {array} numbers - Array of numbers
 * @returns {number} Average
 */
export const calculateAverage = (numbers) => {
  if (numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
};

/**
 * Round number to N decimal places
 * @param {number} value - Value to round
 * @param {number} decimals - Number of decimal places
 * @returns {number} Rounded value
 */
export const roundTo = (value, decimals = 2) => {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
};
