export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '更新时间未知';

  const now = Date.now();
  const diffMs = now - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return '更新于 刚刚';
  if (diffMin < 60) return `更新于 ${diffMin} 分钟前`;

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `更新于 ${diffHour} 小时前`;

  return `更新于 ${date.toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

/** @deprecated 使用 formatRelativeTime */
export const formatUpdatedAt = formatRelativeTime;
