import type { HotPlatform } from '../types/hot';
import { formatRelativeTime } from '../utils/time';
import './HotCard.css';

interface HotCardProps {
  loading?: boolean;
  error?: boolean;
  message?: string;
  data?: HotPlatform;
  onRetry?: () => void;
}

export function HotCard({ loading, error, message, data, onRetry }: HotCardProps) {
  if (loading) {
    return (
      <article className="hot-card hot-card--loading">
        <div className="hot-card__skeleton hot-card__skeleton--title" />
        <div className="hot-card__skeleton hot-card__skeleton--subtitle" />
        <ul className="hot-card__list">
          {Array.from({ length: 8 }).map((_, i) => (
            <li key={i} className="hot-card__skeleton hot-card__skeleton--row" />
          ))}
        </ul>
        <p className="hot-card__status">加载中...</p>
      </article>
    );
  }

  if (error || data?.error) {
    return (
      <article className="hot-card hot-card--error">
        <header className="hot-card__header">
          <h2 className="hot-card__platform">{data?.sourceName ?? '平台'}</h2>
          <span className="hot-card__list-name">{data?.listName ?? '热榜'}</span>
        </header>
        <div className="hot-card__error-body">
          <p>{message ?? data?.message ?? '加载失败，请稍后重试'}</p>
          {onRetry && (
            <button type="button" className="hot-card__retry" onClick={onRetry}>
              点击重试
            </button>
          )}
        </div>
      </article>
    );
  }

  if (!data) return null;

  const isEmpty = !data.items || data.items.length === 0;

  return (
    <article className="hot-card">
      <header className="hot-card__header">
        <h2 className="hot-card__platform">{data.sourceName}</h2>
        <span className="hot-card__list-name">{data.listName}</span>
      </header>

      {isEmpty ? (
        <p className="hot-card__empty">暂无数据</p>
      ) : (
        <ol className="hot-card__list">
          {data.items.map((item) => (
            <li key={`${data.source}-${item.rank}`} className="hot-card__item">
              <span
                className={`hot-card__rank hot-card__rank--${
                  item.rank <= 3 ? item.rank : 'default'
                }`}
              >
                {item.rank}
              </span>
              <div className="hot-card__content">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hot-card__title"
                >
                  {item.title}
                </a>
                {item.heat && <span className="hot-card__heat">{item.heat}</span>}
              </div>
            </li>
          ))}
        </ol>
      )}

      <footer className="hot-card__footer">{formatRelativeTime(data.updatedAt)}</footer>
    </article>
  );
}
