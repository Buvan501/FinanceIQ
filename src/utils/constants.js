/**
 * Application Constants
 */

// Transaction Types
export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

// Transaction Categories
export const CATEGORIES = ['Food', 'Rent', 'Transport', 'Entertainment', 'Health', 'Salary', 'Freelance'];

// User Roles
export const USER_ROLES = {
  VIEWER: 'viewer',
  ADMIN: 'admin',
};

// Sort Options
export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Date (Newest)' },
  { value: 'date-asc', label: 'Date (Oldest)' },
  { value: 'amount-desc', label: 'Amount (High to Low)' },
  { value: 'amount-asc', label: 'Amount (Low to High)' },
];

// Toast Notification Types
export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
  TRANSACTIONS: '/api/transactions',
  CATEGORIES: '/api/categories',
  INSIGHTS: '/api/insights',
  EXPORT: '/api/export',
};

// Mock API Config
export const MOCK_API_CONFIG = {
  DELAY: 800, // milliseconds
  ENABLE_LOGGING: true,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TRANSACTIONS: 'financeiq_transactions',
  USER_ROLE: 'financeiq_role',
  DARK_MODE: 'financeiq_darkMode',
  FILTERS: 'financeiq_filters',
};

// Chart Colors
export const CHART_COLORS = {
  PRIMARY: '#4f46e5', // indigo-600
  SUCCESS: '#10b981', // emerald-500
  DANGER: '#f43f5e', // rose-500
  WARNING: '#f59e0b', // amber-500
  INFO: '#3b82f6', // blue-500
};

// Chart Color Array (for multi-series charts)
export const CHART_COLOR_ARRAY = [
  '#4f46e5', // indigo
  '#10b981', // emerald
  '#f43f5e', // rose
  '#f59e0b', // amber
  '#3b82f6', // blue
];

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'short',
  LONG: 'long',
  NUMERIC: 'numeric',
  ISO: 'iso',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

// Validation Rules
export const VALIDATION = {
  DESCRIPTION_MIN_LENGTH: 2,
  DESCRIPTION_MAX_LENGTH: 100,
  AMOUNT_MIN: 0.01,
  AMOUNT_MAX: 999999999,
};

// Feature Flags
export const FEATURES = {
  ENABLE_DARK_MODE: true,
  ENABLE_CSV_EXPORT: true,
  ENABLE_ROLE_SWITCHING: true,
  ENABLE_DATE_FILTERS: true,
};

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};

// Animation Durations (in milliseconds)
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Timeout Values (in milliseconds)
export const TIMEOUTS = {
  SHORT: 1000,
  MEDIUM: 3000,
  LONG: 5000,
};

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_AMOUNT: 'Please enter a valid amount greater than 0',
  INVALID_DATE: 'Please select a valid date',
  INVALID_DESCRIPTION: 'Description must be at least 2 characters',
  INVALID_CATEGORY: 'Please select a valid category',
  NETWORK_ERROR: 'Network error. Please try again.',
  PERMISSION_DENIED: 'You do not have permission to perform this action',
  NO_DATA: 'No data available',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  TRANSACTION_ADDED: 'Transaction added successfully',
  TRANSACTION_UPDATED: 'Transaction updated successfully',
  TRANSACTION_DELETED: 'Transaction deleted successfully',
  EXPORTED_SUCCESSFULLY: 'Exported successfully',
  ROLE_CHANGED: 'Role changed successfully',
};
