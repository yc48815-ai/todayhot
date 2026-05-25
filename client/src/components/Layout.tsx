import type { ReactNode } from 'react';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
}

const CACHE_MINUTES = 10;

export function Layout({ children, onRefresh, refreshing }: LayoutProps) {
  return (
    <div className="layout">
      <header className="layout__header">
        <div className="layout__header-inner">
          <div className="layout__header-text">
            <h1 className="layout__title">迷你今日热榜</h1>
            <p className="layout__subtitle">一屏扫完微博、知乎、B 站正在发生什么</p>
          </div>
          {onRefresh && (
            <button
              type="button"
              className="layout__refresh"
              onClick={onRefresh}
              disabled={refreshing}
              title="强制刷新（仍受后端缓存约 10 分钟限制，可加 ?refresh=1 跳过）"
            >
              {refreshing ? '刷新中…' : '刷新榜单'}
            </button>
          )}
        </div>
      </header>

      <main className="layout__main">{children}</main>

      <footer className="layout__footer">
        <p>本站为个人学习项目，数据来源于各平台公开 JSON 接口，非官方数据，仅供学习与非商用展示。</p>
        <p>
          点击标题将跳转至对应平台，请以平台页面为准。更新频率约 {CACHE_MINUTES} 分钟（与后端缓存 TTL
          一致，缓存期内「更新于」时间不变属正常现象）。
        </p>
        <p>如有侵权或违规内容，请联系：your-email@example.com</p>
      </footer>
    </div>
  );
}
