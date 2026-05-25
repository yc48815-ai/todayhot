const weiboTitles = [
  '春日赏花攻略火了',
  '某明星官宣恋情',
  'AI 编程入门课',
  '城市马拉松报名',
  '新剧定档引热议',
  '高考倒计时提醒',
  '新能源汽车补贴',
  '职场人午休话题',
  '美食探店 vlog',
  '周末出游推荐',
];

const zhihuTitles = [
  '如何系统学习编程',
  '为什么年轻人不爱加班',
  '有哪些值得推荐的书',
  '程序员如何保持成长',
  '如何看待 AI 取代工作',
  '高效时间管理方法',
  '租房避坑指南',
  '健身新手怎么开始',
  '副业有哪些靠谱方向',
  '旅行中遇到的趣事',
];

const bilibiliTitles = [
  '【教程】一小时入门 React',
  '游戏实况：新关卡挑战',
  '美食 UP 主探店 vlog',
  '科技区：手机评测',
  '音乐：翻唱热门单曲',
  '动画：新番第一集解说',
  '知识区：经济学入门',
  '舞蹈：热门挑战翻跳',
  '生活：租房改造记录',
  '影视：经典电影解说',
];

function buildItems(titles, urlPrefix) {
  return titles.map((title, i) => ({
    rank: i + 1,
    title,
    heat: `${Math.floor(Math.random() * 900 + 100)}万`,
    url: `${urlPrefix}${encodeURIComponent(title)}`,
  }));
}

export function getMockWeibo() {
  return {
    source: 'weibo',
    sourceName: '微博',
    listName: '热搜榜',
    updatedAt: new Date().toISOString(),
    items: buildItems(weiboTitles, 'https://s.weibo.com/weibo?q='),
  };
}

export function getMockZhihu() {
  return {
    source: 'zhihu',
    sourceName: '知乎',
    listName: '热榜',
    updatedAt: new Date().toISOString(),
    items: buildItems(zhihuTitles, 'https://www.zhihu.com/search?q='),
  };
}

export function getMockBilibili() {
  return {
    source: 'bilibili',
    sourceName: 'B站',
    listName: '热搜榜',
    updatedAt: new Date().toISOString(),
    items: buildItems(bilibiliTitles, 'https://search.bilibili.com/all?keyword='),
  };
}

const mockMap = {
  weibo: getMockWeibo,
  zhihu: getMockZhihu,
  bilibili: getMockBilibili,
};

export function getMockBySource(source) {
  const fn = mockMap[source];
  if (!fn) return null;
  return fn();
}

export function getAllMockPlatforms() {
  return ['weibo', 'zhihu', 'bilibili'].map((s) => getMockBySource(s));
}
