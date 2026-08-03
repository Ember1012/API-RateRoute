# API-RateRoute

多中转平台 API 聚合与智能成本路由服务。项目接入用户合法拥有并授权使用的中转平台，按人民币综合成本筛选支持目标模型的可用分组，再提供 OpenAI 兼容接口。

## 项目边界

本项目是 API 聚合和路由服务，不是中转平台、充值或支付系统，也不提供账号注册、账号获取、用户充值、用户计费、多租户销售或套餐销售能力。充值兑换比例仅用于路由成本计算。

## 第一阶段状态

当前第一阶段支持：

- Provider、Group、GroupModel 的管理接口。
- 平台充值兑换比例、分组倍率和模型倍率参与定点成本计算。
- 只筛选明确允许请求模型的分组，并按综合人民币成本排序。
- `GET /health`、`GET /v1/models`。
- `POST /v1/chat/completions` 非流式代理。
- 上游失败时最多尝试三条候选路线；收到有效响应后不再切换。
- 管理后台 API 和前端源码页面，管理员通过 `/api/admin/login` 登录。
- SQLite 本地数据库、内存并发限制和冷却状态。

当前不支持：

- SSE 流式响应。
- `/v1/responses`。
- PostgreSQL 数据库。
- Redis 多实例状态共享。
- 自动余额同步、复杂图表、用户充值、用户计费和多租户能力。

## 本地开发

后端默认监听 `http://localhost:8080`：

```text
go run .
```

前端需要另开终端：

```text
cd frontend
npm install
npm run dev
```

前端默认地址为 `http://localhost:5173`。Vite 会将 `/api`、`/v1` 和 `/health` 代理到 `http://localhost:8080`。本地运行后端不要求预先构建前端，也不要求安装 PostgreSQL 或 Redis。

## 配置

复制环境模板并填写真实值：

```text
copy .env.example .env
```

必须配置：

- `PORT`：服务端口，默认使用 `8080`。
- `DATABASE_PATH`：SQLite 文件路径，本地可使用 `./data/app.db`，容器默认由 Compose 设置为 `/data/app.db`。
- `ENCRYPTION_KEY`：Base64 字符串，解码后必须严格为 32 字节。可使用 `openssl rand -base64 32` 生成。
- `ADMIN_USERNAME`：管理后台用户名。
- `ADMIN_PASSWORD`：管理后台密码。请使用唯一的长随机密码，模板不提供弱默认值。

管理员登录接口为 `POST /api/admin/login`，登录状态使用服务端会话 Cookie。OpenAI 兼容接口的客户端 API Key 由管理接口创建和管理。

## Docker 部署

先创建环境文件：

```text
copy .env.example .env
docker compose up -d --build
```

服务地址为 `http://localhost:8080`，健康检查：

```text
curl http://localhost:8080/health
```

SQLite 数据库通过 `./data:/data` 持久化。重建或更新容器不会删除该目录中的数据库、配置和请求日志；请同时保护 `.env` 中的密钥和管理员密码。

Dockerfile 使用 Node、Go 和 Alpine 三阶段构建：Node 阶段只复制 `frontend/package.json`，执行 `npm install` 后复制前端源码并构建；Go 阶段编译服务，运行镜像只包含 Go 可执行文件、运行库和复制到 `/app/web` 的前端构建产物。当前 Go 服务尚未注册静态文件托管路由，因此 `/app/web` 只是随镜像提供的构建产物，容器运行时不会自动把管理页面作为根路径提供；静态托管仍需后续服务层接入，未修改 Go 代码补齐此功能。

`docker-compose.yml` 将 `.env` 配置为可选 env_file，因此首次部署前可以直接运行 `docker compose config` 或构建命令；若存在 `.env`，其中的变量会被加载，并与 Compose 文件中的 `environment` 配置共同生效。推荐先复制模板并填写部署值：

```text
copy .env.example .env
docker compose up -d --build
```

`docker-compose.postgres.yml` 是 PostgreSQL 占位文件。第一阶段未实现 PostgreSQL，文件不会配置不受支持的 `DB_URL`，也不会启动 PostgreSQL 服务；请继续使用默认 SQLite Compose 配置。

## 运行验证

已实现的基本验证命令：

```text
go test ./...
go vet ./...
cd frontend
npm run typecheck
npm run build
docker compose config
```

这些命令需要在本地实际执行后才能确认通过。本交付未将未执行的命令描述为已验证。若网络受限，Go 模块尚未缓存时，`go test ./...`、`go vet ./...` 或 Docker Go 构建阶段的 `go mod download` 可能因无法下载依赖而阻塞；前端 `npm ci` 同样需要 npm registry 可访问。