import { format, formatDistanceToNow, isPast, isToday, isTomorrow } from 'date-fns';

/**
 * Format a date for display.
 * Examples: "Jan 15, 2024", "Today", "Tomorrow"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (isToday(date))    return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'MMM d, yyyy');
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return format(new Date(dateStr), 'MMM d, yyyy h:mm a');
}

export function formatRelative(dateStr) {
  if (!dateStr) return '—';
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
}

export function isOverdue(task) {
  return task.dueDate &&
    isPast(new Date(task.dueDate)) &&
    task.status !== 'COMPLETED';
}

/**
 * Map status/priority to display labels and badge CSS classes.
 */
export const STATUS_CONFIG = {
  PENDING:     { label: 'Pending',     badge: 'badge-pending',     icon: '⏳' },
  IN_PROGRESS: { label: 'In Progress', badge: 'badge-in_progress', icon: '🔄' },
  COMPLETED:   { label: 'Completed',   badge: 'badge-completed',   icon: '✅' },
};

export const PRIORITY_CONFIG = {
  LOW:    { label: 'Low',    badge: 'badge-low',    icon: '🟢', order: 1 },
  MEDIUM: { label: 'Medium', badge: 'badge-medium', icon: '🟡', order: 2 },
  HIGH:   { label: 'High',   badge: 'badge-high',   icon: '🔴', order: 3 },
};

/**
 * Extract a user-friendly error message from an Axios error.
 */
export function getErrorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response?.data?.validationErrors) {
    return Object.values(error.response.data.validationErrors).join(', ');
  }
  if (error.message) return error.message;
  return 'An unexpected error occurred';
}

/**
 * Format a number for display (e.g., 1234 → "1,234")
 */
export function formatNumber(n) {
  return new Intl.NumberFormat().format(n);
}

/**
 * Truncate a string to maxLength, appending "..." if needed.
 */
export function truncate(str, maxLength = 80) {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}
