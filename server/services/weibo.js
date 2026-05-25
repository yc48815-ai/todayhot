import { formatHeat } from '../utils/format.js';

const WEIBO_API = 'https://weibo.com/ajax/statuses/hot_band';
const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  Referer: 'https://weibo.com/',
  Accept: 'application/json',
};

/**
 * 解析 weibo.com/ajax/statuses/hot_band
 * - data.band_list[].word → title
 * - data.band_list[].num / raw_hot → heat
 */
export async function fetchWeiboHot() {
  const res = await fetch(WEIBO_API, { headers: HEADERS });

  if (!res.ok) {
    throw new Error(`微博接口 HTTP ${res.status}`);
  }

  const json = await res.json();

  if (!json.ok || !json.data?.band_list?.length) {
    throw new Error('微博接口返回数据为空');
  }

  const items = json.data.band_list.slice(0, 20).map((item, index) => {
    const title = item.word || item.note || '';
    const heatNum = item.num ?? item.raw_hot;
    return {
      rank: index + 1,
      title,
      heat: formatHeat(heatNum),
      url: `https://s.weibo.com/weibo?q=${encodeURIComponent(title)}`,
    };
  });

  return {
    source: 'weibo',
    sourceName: '微博',
    listName: '热搜榜',
    updatedAt: new Date().toISOString(),
    items: items.filter((i) => i.title),
  };
}
