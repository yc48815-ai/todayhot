import { Router } from 'express';
import { getCache, setCache, getDefaultTtl } from '../utils/cache.js';
import {
  ALL_SOURCES,
  buildErrorPlatform,
  fetchPlatformHot,
} from '../services/hotService.js';

const router = Router();
const VALID_SOURCES = ALL_SOURCES;

const PLATFORM_ERROR_MSG = {
  weibo: '微博热搜',
  zhihu: '知乎热榜',
  bilibili: 'B站热搜',
};

async function getPlatformWithCache(source, skipCache = false) {
  const cacheKey = `hot:${source}`;

  if (!skipCache) {
    const cached = getCache(cacheKey);
    if (cached) {
      console.log(`[cache hit] ${cacheKey}`);
      return cached.data;
    }
  }

  try {
    const data = await fetchPlatformHot(source);
    setCache(cacheKey, data);
    console.log(`[cache set] ${cacheKey} TTL=${getDefaultTtl()}s`);
    return data;
  } catch (err) {
    const message = err instanceof Error ? err.message : '获取失败';
    console.error(`[fetch error] ${source}:`, message);
    return buildErrorPlatform(source, `${PLATFORM_ERROR_MSG[source] || '热榜'}暂时无法获取，请稍后重试`);
  }
}

router.get('/', async (req, res) => {
  const skipCache = req.query.refresh === '1';
  console.log(`[GET] /api/hot${skipCache ? ' (refresh)' : ''}`);

  const platforms = await Promise.all(
    VALID_SOURCES.map((source) => getPlatformWithCache(source, skipCache)),
  );

  res.json({ platforms });
});

router.get('/:source', async (req, res) => {
  const { source } = req.params;
  const skipCache = req.query.refresh === '1';
  console.log(`[GET] /api/hot/${source}${skipCache ? ' (refresh)' : ''}`);

  if (!VALID_SOURCES.includes(source)) {
    return res.status(404).json({ error: 'Not Found', message: `未知平台: ${source}` });
  }

  const data = await getPlatformWithCache(source, skipCache);
  res.json(data);
});

export default router;
