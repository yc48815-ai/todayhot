# 迷你今日热榜

多平台热搜聚合网站，首页以卡片网格展示微博、知乎、B 站热榜。

## 技术栈

- 前端：React + TypeScript + Vite + CSS
- 后端：Node.js + Express

## 项目结构

```
mini-hot-hub/
├── client/                 # 前端
├── server/
│   ├── services/           # 各平台真实数据抓取
│   ├── utils/cache.js      # 内存缓存
│   └── routes/hot.js
├── DEPLOY_CHECKLIST.md     # 部署前检查表
├── PRD.md
├── TECH_DESIGN.md
└── AGENTS.md
```

## 本地启动

### 1. 安装依赖

```bash
cd client && npm install
cd server && npm install
```

### 2. 同时启动前后端

**终端 1 — 后端（端口 3001）**

```bash
cd server && npm run dev
```

**终端 2 — 前端（端口 5173）**

```bash
cd client && npm run dev
```

浏览器打开 http://localhost:5173

### 3. 验证接口

```bash
curl http://localhost:3001/api/health
curl http://localhost:3001/api/hot
curl "http://localhost:3001/api/hot/weibo?refresh=1"
```

连续请求两次同一接口，第二次终端应出现 `[cache hit]`。

## 数据来源说明

| 平台 | 接口 | 解析字段 |
|------|------|----------|
| 微博 | `weibo.com/ajax/statuses/hot_band` | `band_list[].word`、`num` |
| 知乎 | `api.zhihu.com/topstory/hot-list` | `data[].target.title`、`detail_text` |
| B站 | `api.bilibili.com/x/web-interface/search/square` | `trending.list[].keyword`、`heat_score` |

- 数据通过 Node.js `fetch` 请求各平台公开 JSON 接口，**非 HTML 爬虫**
- 后端内存缓存，默认 **TTL 600 秒（10 分钟）**，可用 `CACHE_TTL` 调整
- 开发环境可用 `?refresh=1` 跳过缓存强制拉取上游
- **免责声明**：本站为个人学习项目，数据来源于各平台公开信息，非官方数据，仅供学习与非商用展示

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `PORT` | 后端端口 | `3001` |
| `CACHE_TTL` | 缓存秒数 | `600` |
| `CLIENT_ORIGIN` | CORS 允许的前端地址 | `http://localhost:5173` |
| `VITE_API_BASE` | 生产环境 API 根地址 | 空（开发走 Vite 代理） |
| `MOCK_FAIL_WEIBO` | 设为 `1` 模拟微博失败 | - |
| `MOCK_FAIL_ZHIHU` | 设为 `1` 模拟知乎失败 | - |
| `MOCK_FAIL_BILIBILI` | 设为 `1` 模拟 B 站失败 | - |

复制 `server/.env.example` 为 `server/.env` 可按需配置。

## 开发说明

- 开发环境：Vite 将 `/api` 代理到 `http://localhost:3001`
- 生产环境：在 Vercel 配置 `VITE_API_BASE` 为后端公网地址（如 Railway 域名）
- 部署前请阅读 [DEPLOY_CHECKLIST.md](./DEPLOY_CHECKLIST.md)

## 常见问题

**端口被占用**

```bash
lsof -i :3001
kill <PID>
```

**代理不生效**

- 确认后端已启动
- 确认请求路径以 `/api` 开头
- 重启 `npm run dev`

**CORS 报错**

- 检查 `CLIENT_ORIGIN` 是否与前端地址一致

**某平台无数据**

- 上游接口可能限流或变更，查看后端终端 `[fetch error]` 日志
- 尝试 `curl "http://localhost:3001/api/hot/weibo?refresh=1"`

## 文档

- [需求研究](./RESEARCH.md)
- [产品需求](./PRD.md)
- [技术设计](./TECH_DESIGN.md)
- [开发指令](./AGENTS.md)
- [部署检查表](./DEPLOY_CHECKLIST.md)
