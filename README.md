# Pocket 记账 前端

基于 Vite + Vue 3 + Pinia + Vue Router 的前端，用于记录每月消费支出：
- 记录用途、类型、重要性、tag、描述，支持配置
- 支持连续输入
- 支持子项
- 月度汇总（类型/重要性/tag 维度）
- 通过接口与后端交互（Python 实现，非本仓库）

## 本地运行

```bash
# 1) 安装依赖（需要 Node.js 18+）
npm install

# 2) 配置后端地址
# 复制 .env.example -> .env 并按需修改：
# VITE_API_BASE_URL=http://localhost:8000/api

# 3) 启动开发服务
npm run dev
```

## 约定的后端接口

- GET /api/config -> { types: string[], importances: string[], tags: string[] }
- PUT /api/config { types, importances, tags } -> 持久化配置
- GET /api/entries?month=YYYY-MM&... -> { items: Entry[], total }
- POST /api/entries -> Entry
- PATCH /api/entries/:id -> Entry
- DELETE /api/entries/:id -> { ok: true }

Entry 结构示例：
```json
{
  "id": 1,
  "date": "2025-11-03T10:00:00Z",
  "amount": 35.5,
  "type": "吃",
  "importance": "必要支出",
  "tag": "",
  "description": "午饭",
  "children": [{ "amount": 5, "description": "饮料" }]
}
```

## 目录结构

- `src/components` 复用组件（录入表单、列表、汇总）
- `src/pages` 路由页面
- `src/stores` Pinia 状态（配置、记录）
- `src/services` API 封装（axios）
- `src/assets` 样式

## 注意

- 首次打开会尝试加载配置；若后端未提供，将使用前端内置默认值。
- 连续输入启用时，提交后会保留“类型/重要性”并聚焦金额框。
- 子项金额与主金额无绑定，可独立记录。


