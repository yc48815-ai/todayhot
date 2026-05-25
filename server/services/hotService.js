import { fetchWeiboHot } from './weibo.js';
import { fetchZhihuHot } from './zhihu.js';
import { fetchBilibiliHot } from './bilibili.js';

const FETCHERS = {
  weibo: fetchWeiboHot,
  zhihu: fetchZhihuHot,
  bilibili: fetchBilibiliHot,
};

const PLATFORM_META = {
  weibo: { sourceName: '微博', listName: '热搜榜' },
  zhihu: { sourceName: '知乎', listName: '热榜' },
  bilibili: { sourceName: 'B站', listName: '热搜榜' },
};

const FAIL_ENV = {
  weibo: 'MOCK_FAIL_WEIBO',
  zhihu: 'MOCK_FAIL_ZHIHU',
  bilibili: 'MOCK_FAIL_BILIBILI',
};

function shouldSimulateFail(source) {
  const envKey = FAIL_ENV[source];
  return envKey && process.env[envKey] === '1';
}

export async function fetchPlatformHot(source) {
  if (shouldSimulateFail(source)) {
    throw new Error(`[dev] ${source} 模拟失败（${FAIL_ENV[source]}=1）`);
  }

  const fetcher = FETCHERS[source];
  if (!fetcher) {
    throw new Error(`未知平台: ${source}`);
  }

  return fetcher();
}

export function buildErrorPlatform(source, message) {
  const meta = PLATFORM_META[source] || { sourceName: source, listName: '热榜' };
  return {
    source,
    sourceName: meta.sourceName,
    listName: meta.listName,
    updatedAt: new Date().toISOString(),
    items: [],
    error: true,
    message: message || '暂时无法获取，请稍后重试',
  };
}

export const ALL_SOURCES = ['weibo', 'zhihu', 'bilibili'];
