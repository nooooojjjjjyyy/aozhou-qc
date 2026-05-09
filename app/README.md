# 澳洲 PRS QC 系统

煤矿液压支架制造质检追溯系统。从钉钉宜搭迁出，FastAPI + React 自建。

## 快速启动

```bash
cp .env.example .env
# 编辑 .env 设置密码
docker compose up -d
```

访问 http://localhost

## 技术栈

- 后端: Python 3.11+ / FastAPI / SQLAlchemy 2.0 / PostgreSQL 15
- 前端: React 18 / TypeScript / Ant Design 5 / Vite
- 部署: Docker Compose / nginx

## 开发

```bash
# 后端
cd backend && pip install -e ".[dev]" && uvicorn app.main:app --reload

# 前端
cd frontend && npm install && npm run dev
```
