import type { HotListResponse, HotPlatform } from '../types/hot';

const API_BASE = import.meta.env.VITE_API_BASE || '';

function buildUrl(path: string, refresh?: boolean): string {
  const url = `${API_BASE}${path}`;
  if (refresh) {
    const sep = path.includes('?') ? '&' : '?';
    return `${url}${sep}refresh=1`;
  }
  return url;
}

async function request<T>(path: string, refresh?: boolean): Promise<T> {
  const res = await fetch(buildUrl(path, refresh));
  if (!res.ok) {
    throw new Error(`请求失败: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchHotPlatform(
  source: string,
  options?: { refresh?: boolean },
): Promise<HotPlatform> {
  return request<HotPlatform>(`/api/hot/${source}`, options?.refresh);
}

export async function fetchAllHot(options?: { refresh?: boolean }): Promise<HotListResponse> {
  return request<HotListResponse>('/api/hot', options?.refresh);
}
