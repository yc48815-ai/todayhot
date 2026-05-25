import { useCallback, useEffect, useState } from 'react';
import { fetchAllHot } from '../api/hot';
import type { HotPlatform } from '../types/hot';

interface UseHotListOptions {
  refresh?: boolean;
}

interface UseHotListResult {
  platforms: HotPlatform[];
  loading: boolean;
  error: string | null;
  reloading: boolean;
  reload: (options?: UseHotListOptions) => void;
}

export function useHotList(): UseHotListResult {
  const [platforms, setPlatforms] = useState<HotPlatform[]>([]);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (options?: UseHotListOptions) => {
    const isRefresh = options?.refresh === true;
    if (isRefresh) {
      setReloading(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const data = await fetchAllHot({ refresh: isRefresh });
      setPlatforms(data.platforms);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : '加载失败，请确认后端已启动（端口 3001）';
      setError(message);
      setPlatforms((prev) => (isRefresh && prev.length > 0 ? prev : []));
    } finally {
      setLoading(false);
      setReloading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { platforms, loading, error, reloading, reload: load };
}
