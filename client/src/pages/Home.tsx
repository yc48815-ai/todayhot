import { useCallback, useState } from 'react';
import { fetchHotPlatform } from '../api/hot';
import { HotCard } from '../components/HotCard';
import { Layout } from '../components/Layout';
import { useHotList } from '../hooks/useHotList';
import type { HotPlatform } from '../types/hot';
import './Home.css';

const PLATFORM_ORDER = ['weibo', 'zhihu', 'bilibili'];

const PLATFORM_META: Record<string, { sourceName: string; listName: string }> = {
  weibo: { sourceName: '微博', listName: '热搜榜' },
  zhihu: { sourceName: '知乎', listName: '热榜' },
  bilibili: { sourceName: 'B站', listName: '热搜榜' },
};

export function Home() {
  const { platforms, loading, error, reloading, reload } = useHotList();
  const [retryingSource, setRetryingSource] = useState<string | null>(null);
  const [platformOverrides, setPlatformOverrides] = useState<Record<string, HotPlatform>>({});

  const getPlatformData = useCallback(
    (source: string): HotPlatform | undefined => {
      if (platformOverrides[source]) return platformOverrides[source];
      return platforms.find((p) => p.source === source);
    },
    [platforms, platformOverrides],
  );

  const handleRefreshAll = useCallback(() => {
    setPlatformOverrides({});
    reload({ refresh: true });
  }, [reload]);

  const handleRetry = useCallback(async (source: string) => {
    setRetryingSource(source);
    try {
      const data = await fetchHotPlatform(source, { refresh: true });
      setPlatformOverrides((prev) => ({ ...prev, [source]: data }));
    } catch {
      const meta = PLATFORM_META[source];
      setPlatformOverrides((prev) => ({
        ...prev,
        [source]: {
          source,
          sourceName: meta?.sourceName ?? source,
          listName: meta?.listName ?? '热榜',
          updatedAt: new Date().toISOString(),
          items: [],
          error: true,
          message: '重试失败，请稍后再试',
        },
      }));
    } finally {
      setRetryingSource(null);
    }
  }, []);

  const showGrid = loading || (!error && platforms.length > 0);
  const showPageError = !loading && error && platforms.length === 0;

  return (
    <Layout onRefresh={handleRefreshAll} refreshing={loading || reloading}>
      {loading && (
        <div className="home__grid">
          {PLATFORM_ORDER.map((source) => (
            <HotCard key={source} loading />
          ))}
        </div>
      )}

      {showPageError && (
        <div className="home__page-error">
          <p>{error}</p>
          <p className="home__page-error-hint">请确认后端已启动：cd server && npm run dev</p>
          <button type="button" onClick={() => reload()}>
            重新加载
          </button>
        </div>
      )}

      {!loading && !showPageError && showGrid && (
        <div className="home__grid">
          {PLATFORM_ORDER.map((source) => {
            const data = getPlatformData(source);
            const isRetrying = retryingSource === source;

            return (
              <HotCard
                key={source}
                loading={isRetrying}
                error={data?.error}
                message={data?.message}
                data={data}
                onRetry={() => handleRetry(source)}
              />
            );
          })}
        </div>
      )}

      {reloading && !loading && (
        <div className="home__refresh-overlay" aria-live="polite">
          正在刷新…
        </div>
      )}
    </Layout>
  );
}
