import { formatHeat } from '../utils/format.js';

const BILIBILI_API = 'https://api.bilibili.com/x/web-interface/search/square?limit=50';
const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  Referer: 'https://www.bilibili.com/',
  Accept: 'application/json',
};

/**
 * 解析 api.bilibili.com/x/web-interface/search/square
 * - data.trending.list[].keyword / show_name → title
 * - data.trending.list[].heat_score → heat
 */
export async function fetchBilibiliHot() {
  const res = await fetch(BILIBILI_API, { headers: HEADERS });

  if (!res.ok) {
    throw new Error(`B站接口 HTTP ${res.status}`);
  }

  const json = await res.json();

  if (json.code !== 0 || !json.data?.trending?.list?.length) {
    throw new Error(json.message || 'B站接口返回数据为空');
  }

  const items = json.data.trending.list.slice(0, 20).map((item, index) => {
    const title = item.show_name || item.keyword || '';
    return {
      rank: index + 1,
      title,
      heat: formatHeat(item.heat_score),
      url: `https://search.bilibili.com/all?keyword=${encodeURIComponent(title)}`,
    };
  });

  return {
    source: 'bilibili',
    sourceName: 'B站',
    listName: '热搜榜',
    updatedAt: new Date().toISOString(),
    items: items.filter((i) => i.title),
  };
}
