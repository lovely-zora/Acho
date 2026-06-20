import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Priority, IncidentStatus, AssetStatus, AssetType } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

export function formatDateTime(dateString: string | undefined): string {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function formatRelativeTime(dateString: string | undefined): string {
  if (!dateString) return '—';
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export function formatCurrency(amount: number | undefined, currency = 'USD'): string {
  if (amount === undefined || amount === null) return '—';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n);
}

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  critical: { label: 'Critical', color: 'text-red-700', bg: 'bg-red-100', dot: 'bg-red-500' },
  high: { label: 'High', color: 'text-orange-700', bg: 'bg-orange-100', dot: 'bg-orange-500' },
  medium: { label: 'Medium', color: 'text-yellow-700', bg: 'bg-yellow-100', dot: 'bg-yellow-500' },
  low: { label: 'Low', color: 'text-blue-700', bg: 'bg-blue-100', dot: 'bg-blue-400' },
};

export const STATUS_CONFIG: Record<IncidentStatus, { label: string; color: string; bg: string }> = {
  open: { label: 'Open', color: 'text-blue-700', bg: 'bg-blue-100' },
  in_progress: { label: 'In Progress', color: 'text-purple-700', bg: 'bg-purple-100' },
  pending: { label: 'Pending', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  resolved: { label: 'Resolved', color: 'text-green-700', bg: 'bg-green-100' },
  closed: { label: 'Closed', color: 'text-gray-600', bg: 'bg-gray-100' },
  on_hold: { label: 'On Hold', color: 'text-gray-600', bg: 'bg-gray-200' },
};

export const ASSET_STATUS_CONFIG: Record<AssetStatus, { label: string; color: string; bg: string }> = {
  in_use: { label: 'In Use', color: 'text-green-700', bg: 'bg-green-100' },
  available: { label: 'Available', color: 'text-blue-700', bg: 'bg-blue-100' },
  in_repair: { label: 'In Repair', color: 'text-orange-700', bg: 'bg-orange-100' },
  retired: { label: 'Retired', color: 'text-gray-600', bg: 'bg-gray-100' },
  stolen: { label: 'Stolen', color: 'text-red-700', bg: 'bg-red-100' },
  disposed: { label: 'Disposed', color: 'text-gray-500', bg: 'bg-gray-100' },
  in_store: { label: 'In Store', color: 'text-teal-700', bg: 'bg-teal-100' },
};

export const ASSET_TYPE_ICONS: Record<AssetType, string> = {
  workstation: '🖥️',
  server: '🖧',
  laptop: '💻',
  mobile: '📱',
  printer: '🖨️',
  switch: '🔀',
  router: '📡',
  software: '💿',
  other: '📦',
};

export const SLA_STATUS_CONFIG = {
  within: { label: 'Within SLA', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' },
  due_soon: { label: 'Due Soon', color: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  overdue: { label: 'Overdue', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
  paused: { label: 'Paused', color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' },
};

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function generateAvatarColor(id: string): string {
  const colors = [
    'bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500',
    'bg-pink-500', 'bg-teal-500', 'bg-indigo-500', 'bg-red-500',
  ];
  const index = id.charCodeAt(0) % colors.length;
  return colors[index];
}

export function timeAgo(date: string): string {
  return formatRelativeTime(date);
}

export function calcSLAPercentage(created: string, due: string): number {
  const now = Date.now();
  const start = new Date(created).getTime();
  const end = new Date(due).getTime();
  const total = end - start;
  const elapsed = now - start;
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

export function daysUntil(dateString: string): number {
  const now = new Date();
  const target = new Date(dateString);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
