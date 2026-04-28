# Vibe Coding 比赛脚手架

面向 Vibe Coding 竞赛的全栈脚手架。复制即用，专注业务，快速参赛。

## 技术栈

### 前端
- **Vite 8** - 构建工具
- **React 19** - UI 框架
- **TypeScript 6** - 类型安全
- **Tailwind CSS v4** - CSS 优先样式方案，赛博朋克主题
- **Shadcn/ui** - 组件库（New York 风格，Zinc 基础色）
- **Framer Motion 12** - 动画引擎
- **Lucide React** - 图标库
- **React Router v7** - SPA 路由（含路由守卫）
- **Zustand 5** - 客户端状态管理
- **TanStack Query 5** - 服务端状态管理
- **React Hook Form 7** - 表单管理
- **Zod 4** - Schema 校验
- **Ky** - HTTP 客户端（自动刷新 Token）
- **date-fns 4** - 日期工具
- **Sonner** - Toast 通知

### 后端
- **FastAPI** - 异步 Python Web 框架
- **SQLAlchemy 2.0** - 异步 ORM（含外键约束）
- **aiosqlite** - 异步 SQLite 驱动
- **Alembic** - 数据库迁移
- **Pydantic v2** - 数据校验
- **PyJWT** - JWT 认证（Access + Refresh Token）
- **bcrypt** - 密码加密
- **slowapi** - API 限流
- **structlog** - 结构化日志
- **aiofiles** - 异步文件上传
- **uvicorn** - ASGI 服务器

## 快速开始

```bash
# 安装依赖
make install

# 同时启动前端和后端
make dev
```

前端运行在 http://localhost:5173，后端运行在 http://localhost:8000。

Vite 自动将 `/api` 请求代理到 FastAPI。

## 项目结构

```
Game/
├── frontend/              # Vite + React SPA
│   ├── src/
│   │   ├── api/           # Ky 客户端 + TanStack Query hooks
│   │   │   └── queries/   # auth, items, upload hooks
│   │   ├── components/
│   │   │   ├── ui/        # Shadcn/ui 组件
│   │   │   ├── layout/    # Header, Footer
│   │   │   ├── demo/      # Hero, FeatureCards, ApiDemo
│   │   │   ├── ErrorBoundary.tsx   # 错误边界
│   │   │   └── ProtectedRoute.tsx  # 路由守卫
│   │   ├── pages/         # Home, Demo, Auth
│   │   ├── stores/        # Zustand 状态（认证 + 主题）
│   │   ├── types/         # TypeScript 类型
│   │   ├── validators/    # Zod Schema
│   │   └── lib/           # 工具函数
│   └── components.json
├── backend/               # FastAPI
│   ├── app/
│   │   ├── core/          # 核心模块
│   │   │   ├── deps.py    # 依赖注入（JWT 认证）
│   │   │   ├── exceptions.py  # 统一异常处理
│   │   │   ├── logging.py     # structlog 日志配置
│   │   │   └── rate_limit.py  # slowapi 限流
│   │   ├── models/        # SQLAlchemy 模型
│   │   ├── schemas/       # Pydantic Schema
│   │   ├── routers/       # API 端点
│   │   │   ├── auth.py    # 认证（含 Refresh Token）
│   │   │   ├── items.py   # CRUD 示例
│   │   │   ├── upload.py  # 文件上传
│   │   │   └── health.py  # 健康检查
│   │   └── services/      # 业务逻辑
│   ├── alembic/           # 数据库迁移
│   ├── uploads/           # 上传文件目录
│   └── pyproject.toml
├── .github/workflows/     # GitHub Actions CI
├── Makefile               # 一键命令
└── README.md
```

## API 端点

### 认证

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/api/v1/auth/register` | 注册新用户 | 公开 |
| POST | `/api/v1/auth/login` | 登录获取 Token 对 | 公开 |
| POST | `/api/v1/auth/refresh` | 刷新 Token 对 | 登录 |
| GET | `/api/v1/auth/me` | 获取当前用户信息 | 登录 |
| POST | `/api/v1/auth/admin/register` | 注册管理员 | 管理员 |

### Items

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/v1/items` | 分页查询 Item | 公开 |
| GET | `/api/v1/items/:id` | 获取单个 Item | 公开 |
| POST | `/api/v1/items` | 创建 Item | 登录 |
| PUT | `/api/v1/items/:id` | 更新 Item | 创建者/管理员 |
| DELETE | `/api/v1/items/:id` | 删除 Item | 创建者/管理员 |

### 文件上传

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| POST | `/api/v1/upload` | 上传文件 | 登录 |

### 分页参数

`GET /api/v1/items?page=1&page_size=20&sort_by=created_at&sort_order=desc`

> `sort_by` 仅允许白名单字段：`id`, `title`, `owner_id`, `created_at`, `updated_at`

> FastAPI 自带交互式 API 文档，启动后访问 http://localhost:8000/docs 查看 Swagger UI。

## 安全特性

- **JWT 双 Token**：Access Token（30min）+ Refresh Token（7天），自动续期
- **SECRET_KEY 校验**：启动时检测默认密钥并发出警告
- **API 限流**：slowapi 默认 200 次/分钟，防止暴力攻击
- **排序注入防护**：`sort_by` 参数白名单校验
- **外键约束**：Item.owner_id 关联 User.id，保证数据完整性
- **路由守卫**：前端 ProtectedRoute 组件，未登录自动跳转

## 默认账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 管理员 |

> 生产环境请务必修改密码和 `SECRET_KEY`！

## Makefile 命令

| 命令 | 说明 |
|------|------|
| `make install` | 安装前后端依赖 |
| `make dev` | 同时启动前后端开发服务器 |
| `make frontend` | 仅启动前端 |
| `make backend` | 仅启动后端 |
| `make build` | 构建前端生产版本 |
| `make clean` | 清理构建产物和数据库 |
| `make migrate` | 执行数据库迁移 |
| `make makemigration msg="描述"` | 创建新迁移 |

## 作为脚手架使用

1. 复制整个目录
2. 重命名为你的项目名
3. 修改 `backend/.env` 中的 `SECRET_KEY`
4. 执行 `make install && make dev`
5. 开始构建你的参赛作品！

## 许可证

MIT
