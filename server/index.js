import express from 'express';
import cors from 'cors';
import hotRouter from './routes/hot.js';
import { getDefaultTtl } from './utils/cache.js';

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const CACHE_TTL = getDefaultTtl();

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/hot', hotRouter);

app.listen(PORT, () => {
  console.log(`[server] 运行在 http://localhost:${PORT}`);
  console.log(`[server] CORS 允许: ${CLIENT_ORIGIN}`);
  console.log(`[server] 缓存 TTL: ${CACHE_TTL}s`);
  if (process.env.MOCK_FAIL_WEIBO === '1') console.log('[dev] MOCK_FAIL_WEIBO=1');
  if (process.env.MOCK_FAIL_ZHIHU === '1') console.log('[dev] MOCK_FAIL_ZHIHU=1');
  if (process.env.MOCK_FAIL_BILIBILI === '1') console.log('[dev] MOCK_FAIL_BILIBILI=1');
});
