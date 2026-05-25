# 部署前检查表

## 构建

- [ ] `cd client && npm run build` 成功，`dist/` 已生成
- [ ] 本地 `cd server && npm start` 可正常启动

## 环境变量

| 变量 | 位置 | 说明 |
|------|------|------|
| `VITE_API_BASE` | Vercel（前端） | 后端公网地址，无末尾斜杠 |
| `PORT` | Railway（后端） | 通常由平台注入 |
| `CACHE_TTL` | Railway（后端） | 默认 `600`（10 分钟） |
| `CLIENT_ORIGIN` | Railway（后端） | 前端 Vercel 域名，用于 CORS |

## 联调

- [ ] 线上首页三卡均有数据
- [ ] 标题可点击跳转
- [ ] 单平台失败时其他卡片正常
- [ ] 浏览器 Network 无 CORS 报错

## 合规

- [ ] 页脚含学习项目、非官方数据声明
- [ ] 更新频率说明与 `CACHE_TTL` 一致
