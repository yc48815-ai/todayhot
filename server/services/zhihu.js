const ZHIHU_API = 'https://api.zhihu.com/topstory/hot-list?limit=50';
const HEADERS = {
  'User-Agent': 'osee2unifiedRelease/8.40.0 Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)',
  Host: 'api.zhihu.com',
  Accept: 'application/json',
};

function toWebUrl(apiUrl, id) {
  if (apiUrl && apiUrl.includes('zhihu.com/questions/')) {
    return apiUrl.replace('api.zhihu.com', 'www.zhihu.com').replace('/questions/', '/question/');
  }
  return `https://www.zhihu.com/question/${id}`;
}

/**
 * 解析 api.zhihu.com/topstory/hot-list
 * - data[].target.title → title
 * - data[].detail_text → heat（如「694 万热度」）
 * - data[].target.url / target.id → 跳转链接
 */
export async function fetchZhihuHot() {
  const res = await fetch(ZHIHU_API, { headers: HEADERS });

  if (!res.ok) {
    throw new Error(`知乎接口 HTTP ${res.status}`);
  }

  const json = await res.json();

  if (!json.data?.length) {
    throw new Error('知乎接口返回数据为空');
  }

  const items = json.data.slice(0, 20).map((entry, index) => {
    const target = entry.target || {};
    const title = target.title || entry.title || '';
    const heat = entry.detail_text || undefined;
    return {
      rank: index + 1,
      title,
      heat,
      url: toWebUrl(target.url, target.id),
    };
  });

  return {
    source: 'zhihu',
    sourceName: '知乎',
    listName: '热榜',
    updatedAt: new Date().toISOString(),
    items: items.filter((i) => i.title),
  };
}
