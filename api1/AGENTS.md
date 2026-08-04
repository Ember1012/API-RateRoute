# 多中转平台智能成本路由项目开发规范

## 一、项目定位

本项目是一个可通过 Docker 部署的多中转平台 API 聚合与智能路由系统。

系统用于接入多个用户合法拥有并授权使用的 API 中转平台，并统一向客户端提供 OpenAI 兼容接口。

项目核心目标不是简单轮询，而是：

1. 接入多个中转平台。
2. 每个平台可以配置不同的充值兑换比例。
3. 每个平台下面可以配置多个分组。
4. 每个分组可以配置不同的分组倍率。
5. 每个分组可以配置允许调用的模型。
6. 收到模型请求后，只筛选支持该模型的分组。
7. 将不同平台和分组的费用统一折算成人民币成本。
8. 自动调用综合人民币成本最低的可用分组。
9. 最低价分组不可用时，自动尝试下一个候选分组。
10. 记录最终使用的平台、分组、模型、成本和请求结果。

本项目不是：

* 中转平台本身
* 用户充值系统
* 支付系统
* 账号自动注册系统
* 中转账号获取工具
* 多租户销售平台
* API 套餐销售系统

项目中的“充值兑换比例”只用于计算路由成本，不实现真实充值功能。

---

# 二、固定技术栈

后端固定使用：

* Go
* Gin
* GORM
* SQLite
* PostgreSQL
* 标准 `net/http`
* `context.Context`

前端固定使用：

* React
* TypeScript
* Vite
* Tailwind CSS
* Radix UI
* Lucide React
* React Router
* npm

本地默认数据库：

* SQLite

生产环境可选：

* SQLite
* PostgreSQL

Redis：

* V1 不作为必要依赖
* 可以使用内存实现并发计数和冷却状态
* 后续需要多实例部署时再考虑 Redis

未经用户明确同意，禁止替换技术栈。

禁止改成：

* Node.js 后端
* Next.js
* NestJS
* Vue
* Nuxt
* Java
* Python 后端
* 微服务
* Kubernetes
* GraphQL

---

# 三、本地开发和 Docker 要求

## 3.1 后端本地启动

项目根目录必须支持：

```bash
go run .
```

默认监听：

```text
http://localhost:8080
```

## 3.2 前端本地启动

```bash
cd frontend
npm install
npm run dev
```

默认地址：

```text
http://localhost:5173
```

Vite 代理：

```text
/api    -> http://localhost:8080
/v1     -> http://localhost:8080
/health -> http://localhost:8080
```

必须保证：

* Windows 下可以直接开发
* 不依赖 Bash 才能启动
* 不需要先安装 PostgreSQL
* 不需要先安装 Redis
* 不需要先构建前端才能运行 `go run .`
* 前后端可以分别启动和调试

## 3.3 Docker 部署

必须提供：

```text
Dockerfile
docker-compose.yml
docker-compose.postgres.yml
.dockerignore
.env.example
```

Dockerfile 使用多阶段构建：

1. Node 阶段构建 React 前端。
2. Go 阶段编译后端。
3. 最终镜像只包含 Go 可执行文件和必要运行文件。
4. 前端构建产物嵌入或复制到 Go 服务。
5. 最终只运行一个 Go 服务。
6. Go 服务同时提供管理后台静态文件和 API。

默认启动：

```bash
docker compose up -d --build
```

用户数据必须挂载到持久化目录。

升级镜像和重新创建容器不得清空：

* 数据库
* 平台配置
* 分组配置
* 模型配置
* API Key
* 请求日志

---

# 四、核心业务概念

系统必须使用以下层级：

```text
中转平台 Provider
└── 分组 Group
    └── 分组模型 GroupModel
```

请求路由关系：

```text
客户端请求模型
→ 查找支持该模型的 GroupModel
→ 找到对应 Group
→ 找到对应 Provider
→ 计算实际人民币成本
→ 选择最低成本可用路线
```

---

# 五、中转平台 Provider

每个中转平台至少包含：

```text
id
name
code
base_url
api_key_encrypted
credit_usd_per_cny
enabled
timeout_seconds
max_retries
status
last_check_at
last_error
created_at
updated_at
```

字段说明：

## 5.1 `credit_usd_per_cny`

表示充值 1 元人民币可以获得多少美元平台额度。

示例一：

```text
1 元人民币 = 1 美元额度
```

配置为：

```text
credit_usd_per_cny = 1
```

示例二：

```text
1 元人民币 = 1/7 美元额度
```

配置为：

```text
credit_usd_per_cny = 0.142857142857
```

不得使用浮点数直接参与金额计算。

Go 后端必须使用：

* 定点小数
* Decimal 类型
* 或以整数微单位存储

禁止使用 `float32` 或 `float64` 直接计算最终成本。

## 5.2 平台认证

V1 默认支持：

```http
Authorization: Bearer <API_KEY>
```

同时允许平台配置额外请求头。

例如：

```json
{
  "X-API-Key": "value",
  "X-User-ID": "value"
}
```

敏感请求头必须加密保存。

日志和前端接口不得返回完整密钥。

---

# 六、分组 Group

一个平台可以包含多个分组。

每个分组至少包含：

```text
id
provider_id
name
code
multiplier
enabled
priority
max_concurrency
cooldown_seconds
base_url_override
api_key_override_encrypted
extra_headers_encrypted
status
current_concurrency
consecutive_failures
cooldown_until
last_success_at
last_failure_at
last_error
created_at
updated_at
```

## 6.1 分组倍率

`multiplier` 表示该分组相对于模型标准价格的计费倍率。

例如：

```text
倍率 1
倍率 0.8
倍率 0.5
倍率 0.1
倍率 2
```

必须支持小数。

## 6.2 分组独立配置

分组默认继承所属平台的：

* Base URL
* API Key
* 请求头
* 超时时间

但允许分组覆盖：

* Base URL
* API Key
* 额外请求头

这样既支持：

* 一个 API Key 下的多个分组

也支持：

* 每个分组使用不同 API Key
* 每个分组指向不同渠道地址

## 6.3 分组选择参数

不同中转平台指定分组的方式可能不同。

每个分组必须支持配置调用方式：

```text
NONE
HEADER
QUERY
MODEL_PREFIX
MODEL_SUFFIX
API_KEY
```

示例：

### 请求头指定

```http
X-Group: vip
```

### Query 参数指定

```text
?group=vip
```

### 模型前缀

```text
vip/gpt-5
```

### 模型后缀

```text
gpt-5-vip
```

禁止把某个平台的分组调用方式写死在公共路由代码中。

必须使用可配置的分组请求转换器。

---

# 七、分组模型 GroupModel

每个分组必须单独配置可以调用哪些模型。

字段至少包含：

```text
id
group_id
request_model
upstream_model
enabled
model_multiplier
input_price_override
output_price_override
cached_input_price_override
created_at
updated_at
```

## 7.1 模型名称映射

`request_model` 是客户端请求的模型名称。

`upstream_model` 是发送给中转平台的真实模型名称。

例如：

```text
request_model = gpt-5
upstream_model = gpt-5-2025-08-07
```

或者：

```text
request_model = claude-sonnet
upstream_model = claude-sonnet-4-20250514
```

同一个客户端模型可以在不同分组映射到不同的上游模型名称。

## 7.2 模型可用范围

只有显式配置在分组模型列表中的模型，才允许发送给该分组。

禁止出现以下逻辑：

```text
分组没有配置模型
→ 默认认为所有模型都可以调用
```

正确逻辑：

```text
分组没有配置模型
→ 该分组不支持任何模型
```

必须采用明确允许列表。

## 7.3 模型额外倍率

默认：

```text
model_multiplier = 1
```

当某个分组对不同模型存在额外倍率时，可以单独配置。

最终倍率：

```text
final_multiplier = group.multiplier × group_model.model_multiplier
```

---

# 八、综合成本计算

## 8.1 核心成本因子

对于同一个请求模型，路由时使用以下成本因子比较：

```text
综合成本因子 =
分组倍率 × 模型倍率 ÷ 每人民币可获得的美元额度
```

公式：

```text
effective_cost_factor =
group_multiplier
× model_multiplier
÷ credit_usd_per_cny
```

数值越小，实际人民币成本越低。

## 8.2 计算示例

平台 A：

```text
1 元人民币 = 1 美元额度
分组倍率 = 1
模型倍率 = 1
```

综合成本因子：

```text
1 × 1 ÷ 1 = 1
```

平台 B：

```text
1 元人民币 = 1/7 美元额度
分组倍率 = 0.1
模型倍率 = 1
```

综合成本因子：

```text
0.1 ÷ 0.142857 ≈ 0.7
```

因此平台 B 的人民币实际成本更低。

虽然平台 B 的充值兑换比例更差，但因为分组倍率更低，最终综合成本仍然低于平台 A。

系统禁止只比较：

* 平台充值倍率
* 分组倍率
* 模型倍率

必须计算完整的综合成本因子。

## 8.3 实际请求成本

当模型标准输入价格和输出价格可用时，估算人民币成本：

```text
上游美元成本 =
输入 Token 成本
+ 输出 Token 成本
+ 缓存 Token 成本
```

```text
人民币实际成本 =
上游美元成本
× 分组倍率
× 模型倍率
÷ credit_usd_per_cny
```

请求完成后需要记录：

```text
input_tokens
output_tokens
cached_tokens
upstream_usd_cost
estimated_cny_cost
effective_cost_factor
```

V1 的路由排序主要使用综合成本因子。

不要因为请求前无法预知输出 Token 数量而阻止路由。

---

# 九、路由选择算法

收到请求后，必须严格按照以下顺序处理。

## 第一步：验证客户端 API Key

验证本系统签发的 API Key。

无效时直接拒绝，不得调用任何上游平台。

## 第二步：读取请求模型

从请求中取得客户端请求的模型，例如：

```json
{
  "model": "gpt-5"
}
```

## 第三步：查找模型候选路线

查询所有满足以下条件的 GroupModel：

```text
request_model = 请求模型
enabled = true
```

然后关联对应的 Group 和 Provider。

## 第四步：过滤不可用路线

排除：

* Provider 已禁用
* Group 已禁用
* GroupModel 已禁用
* Provider 状态不可用
* Group 正在冷却
* Group 达到最大并发
* Group 凭据缺失
* Provider 凭据缺失
* Base URL 无效
* 模型不在分组允许列表
* 连续失败达到禁用阈值
* 被管理员手动暂停

## 第五步：计算综合成本

对每个候选路线计算：

```text
effective_cost_factor
```

## 第六步：排序

默认排序规则：

```text
1. 综合成本因子升序
2. priority 降序
3. 当前并发升序
4. 最近失败次数升序
5. 最近成功时间降序
6. ID 升序
```

其中：

* 综合成本最低优先
* 相同成本时优先级更高者优先
* 相同优先级时当前负载更低者优先

## 第七步：调用最优路线

选择排序后的第一条候选路线。

构造最终上游请求：

* 替换模型名称
* 添加平台认证
* 添加分组认证
* 添加分组请求头
* 应用 Base URL 覆盖
* 设置请求超时
* 传递客户端取消信号

## 第八步：失败切换

允许在响应内容还没有发送给客户端前切换候选路线。

可以切换的情况：

* DNS 错误
* 连接失败
* TLS 错误
* 请求超时
* HTTP 429
* HTTP 502
* HTTP 503
* HTTP 504
* 上游明确返回渠道不可用
* 上游明确返回余额不足

默认最多尝试：

```text
3 条不同候选路线
```

禁止无限重试。

禁止对同一条失败路线立即重复调用。

## 第九步：流式响应限制

流式请求中：

* 在第一个 SSE 数据块发给客户端前，可以切换路线。
* 一旦已经向客户端输出有效流数据，禁止切换路线。
* 客户端断开时，必须立即取消上游请求。
* 不得继续消耗上游额度。

---

# 十、余额与健康状态

不同中转平台可能没有统一的余额查询接口。

V1 必须支持三种余额模式：

```text
MANUAL
API
DISABLED
```

## 10.1 MANUAL

管理员手动填写：

```text
remaining_credit
```

用于后台展示。

不强制参与精确路由判断。

## 10.2 API

为指定平台实现余额查询适配器。

余额查询不得写死到公共 Provider 逻辑中。

需要定义接口：

```go
type BalanceFetcher interface {
    FetchBalance(ctx context.Context, provider Provider) (*BalanceResult, error)
}
```

## 10.3 DISABLED

不查询余额。

仅根据请求成功、失败和健康检查判断路线状态。

## 10.4 余额不足

明确检测到余额不足时：

* 暂停该 Provider 或 Group
* 记录错误原因
* 不再进入候选列表
* 管理员手动恢复或余额检查成功后恢复

---

# 十一、并发和冷却机制

每个 Group 支持配置：

```text
max_concurrency
cooldown_seconds
```

调用前：

```text
current_concurrency + 1
```

请求结束后，无论成功或失败：

```text
current_concurrency - 1
```

必须使用安全的并发控制。

禁止出现请求异常后并发计数无法释放的问题。

收到 429 时：

* 将该 Group 设置为冷却状态
* 设置 `cooldown_until`
* 冷却期间不参与新请求
* 冷却结束后自动重新进入候选列表

连续失败时采用有限退避。

禁止设计自动绕过平台限流或平台风控的机制。

---

# 十二、管理后台页面

V1 后台只包含：

```text
/admin/login
/admin/dashboard
/admin/providers
/admin/providers/:id
/admin/groups
/admin/models
/admin/api-keys
/admin/requests
/admin/settings
```

## 12.1 平台管理

支持：

* 添加平台
* 编辑平台
* 删除平台
* 启用和禁用
* 配置 Base URL
* 配置 API Key
* 配置充值兑换比例
* 测试连接
* 查看平台状态
* 查看平台下的分组
* 查看最近错误

平台列表必须展示：

```text
平台名称
充值兑换比例
人民币每美元额度成本
分组数量
可用分组数量
状态
最近检测时间
```

## 12.2 分组管理

支持：

* 添加分组
* 编辑分组
* 删除分组
* 启用和禁用
* 配置分组倍率
* 配置模型倍率
* 配置最大并发
* 配置冷却时间
* 配置凭据覆盖
* 配置 Base URL 覆盖
* 测试分组
* 配置可调用模型

分组列表必须展示：

```text
所属平台
分组名称
分组倍率
支持模型数量
综合成本因子范围
当前并发
冷却状态
健康状态
```

## 12.3 模型路由页面

按客户端模型聚合展示。

例如：

```text
gpt-5
├── 平台 B / 低价组 / 成本因子 0.7
├── 平台 A / 默认组 / 成本因子 1
└── 平台 C / 高速组 / 成本因子 1.2
```

必须可以直观看到：

* 一个模型有哪些可用路线
* 每条路线的综合成本
* 最低成本路线
* 备用路线顺序
* 上游真实模型名称
* 路线当前是否可用

## 12.4 请求日志

记录：

```text
request_id
client_api_key_id
request_model
upstream_model
provider_id
group_id
stream
status_code
input_tokens
output_tokens
cached_tokens
effective_cost_factor
estimated_cny_cost
duration_ms
first_token_ms
retry_count
failure_reason
created_at
```

禁止记录：

* 完整客户端 API Key
* 完整上游 API Key
* 完整用户提示词
* 完整上游响应
* 敏感请求头

---

# 十三、对外 API

V1 只实现：

```text
GET  /health
GET  /v1/models
POST /v1/chat/completions
POST /v1/responses
```

`GET /v1/models` 只返回至少存在一条可用路线的模型。

例如：

```text
某模型配置在分组中
但所有对应平台和分组均已禁用
```

则该模型不应该出现在 `/v1/models` 中。

OpenAI 兼容接口必须支持：

* Bearer API Key
* JSON 请求
* 非流式响应
* SSE 流式响应
* 请求取消
* 上游超时
* 统一错误格式
* Request ID
* 有限失败切换

V1 不实现：

* 图片生成
* 音频
* 文件上传
* Batch
* Assistants
* MCP
* WebSocket
* 用户充值
* 用户计费
* 套餐销售

---

# 十四、数据库核心表

至少包含：

```text
providers
provider_secrets
groups
group_secrets
group_models
client_api_keys
request_logs
system_settings
health_check_logs
```

数据库关系：

```text
providers 1:N groups
groups 1:N group_models
client_api_keys 1:N request_logs
providers 1:N request_logs
groups 1:N request_logs
```

金额和倍率字段必须采用：

* Decimal
* 定点整数
* 或字符串形式的精确小数

禁止使用二进制浮点直接保存最终金额。

---

# 十五、代码模块划分

推荐结构：

```text
project-root/
├── main.go
├── internal/
│   ├── app/
│   ├── config/
│   ├── server/
│   ├── database/
│   ├── auth/
│   ├── provider/
│   ├── group/
│   ├── modelroute/
│   ├── pricing/
│   ├── scheduler/
│   ├── upstream/
│   ├── healthcheck/
│   ├── requestlog/
│   ├── apikey/
│   ├── crypto/
│   └── settings/
├── api/
│   ├── admin/
│   ├── openai/
│   └── middleware/
├── frontend/
├── web/
├── Dockerfile
├── docker-compose.yml
├── docker-compose.postgres.yml
├── .env.example
└── README.md
```

核心职责：

```text
pricing
负责人民币成本和综合成本因子计算

scheduler
负责候选过滤、排序、并发和失败切换

upstream
负责构建和发送上游请求

provider
负责中转平台配置

group
负责分组配置

modelroute
负责客户端模型和上游模型映射

healthcheck
负责平台和分组健康状态

requestlog
负责请求结果和成本记录
```

禁止把价格计算、路由排序和 HTTP 请求全部写在同一个 Handler 中。

---

# 十六、Codex 不得偏离的规则

Codex 必须遵守：

1. 不得把项目改造成普通随机轮询代理。
2. 不得只按照分组倍率排序。
3. 不得忽略平台充值兑换比例。
4. 不得将所有分组默认视为支持所有模型。
5. 不得在没有模型配置时尝试调用该分组。
6. 不得把价格计算写死在前端。
7. 后端必须作为成本计算的唯一可信来源。
8. 不得为了最低价格忽略分组健康状态。
9. 不得为了最低价格忽略并发限制。
10. 不得无限重试。
11. 不得在流已经输出后切换上游。
12. 不得自行增加充值、支付、用户套餐或返佣功能。
13. 不得自行增加多租户。
14. 不得自行更换技术栈。
15. 不得未经允许大规模重构。
16. 不得将真实密钥写入代码、日志或数据库明文字段。
17. 不得使用假数据伪装功能已经完成。
18. 不得声称未执行的测试已经通过。

---

# 十七、第一阶段开发任务

第一阶段只完成可运行的核心 MVP。

必须完成：

1. Go 项目初始化。
2. React、TypeScript、Vite 前端初始化。
3. SQLite 数据库初始化。
4. Provider 数据模型和管理接口。
5. Group 数据模型和管理接口。
6. GroupModel 数据模型和管理接口。
7. 平台充值兑换比例配置。
8. 分组倍率配置。
9. 分组模型允许列表。
10. 客户端模型到上游模型映射。
11. 综合成本因子计算模块。
12. 路由候选过滤和排序模块。
13. `GET /health`。
14. `GET /v1/models`。
15. `POST /v1/chat/completions` 非流式代理。
16. 最多三条候选路线的失败切换。
17. 基础请求日志。
18. 管理后台平台页面。
19. 管理后台分组页面。
20. 管理后台模型路由页面。
21. Dockerfile。
22. SQLite 版 `docker-compose.yml`。
23. `.env.example`。
24. README 本地开发说明。
25. 成本计算单元测试。
26. 路由排序单元测试。

第一阶段暂不完成：

* SSE 流式响应
* `/v1/responses`
* PostgreSQL
* Redis
* 自动余额同步
* 复杂图表
* 用户充值
* 用户计费
* 多租户
* 套餐销售

完成第一阶段后必须停止，不得自动继续扩展。

---

# 十八、必须编写的测试

至少覆盖以下场景。

## 成本计算测试

平台 A：

```text
credit_usd_per_cny = 1
group_multiplier = 1
model_multiplier = 1
```

预期：

```text
effective_cost_factor = 1
```

平台 B：

```text
credit_usd_per_cny = 1/7
group_multiplier = 0.1
model_multiplier = 1
```

预期：

```text
effective_cost_factor ≈ 0.7
```

平台 B 应排在平台 A 前面。

## 模型过滤测试

```text
分组 A 支持 gpt-5
分组 B 只支持 claude-sonnet
请求模型为 gpt-5
```

预期：

```text
只有分组 A 进入候选列表
```

## 禁用测试

最低成本分组被禁用。

预期：

```text
选择第二低成本分组
```

## 冷却测试

最低成本分组正在冷却。

预期：

```text
跳过该分组
```

## 并发测试

最低成本分组达到最大并发。

预期：

```text
选择下一候选分组
```

## 失败切换测试

第一候选返回 503。

预期：

```text
尝试第二候选
```

第一候选已经返回有效响应内容。

预期：

```text
不得再切换候选
```

---

# 十九、Codex 每次执行任务的流程

开始修改前必须先输出：

1. 对当前任务的理解。
2. 准备创建或修改的文件。
3. 本次不会修改的内容。
4. 数据库是否发生变化。
5. 验证命令。

修改时：

* 只修改完成当前任务所必需的文件。
* 不顺便增加功能。
* 不更新无关依赖。
* 不改变现有接口。
* 不改变成本公式。
* 不改变模型明确允许列表规则。

完成后必须执行：

```bash
gofmt -w .
go test ./...
go vet ./...
```

前端执行：

```bash
cd frontend
npm run typecheck
npm run build
```

Docker 相关修改执行：

```bash
docker compose config
docker build .
```

完成后汇报：

1. 修改文件。
2. 实现内容。
3. 未实现内容。
4. 数据库迁移。
5. 测试命令。
6. 实际测试结果。
7. 本地启动方法。
8. Docker 启动方法。
9. 已知限制。

不能运行某项测试时必须明确说明原因。

---

# 二十、最终决策原则

存在多个实现方案时，按以下优先级选择：

1. 正确计算人民币综合成本。
2. 只选择支持请求模型的分组。
3. 不调用禁用或异常路线。
4. 数据和密钥安全。
5. 本地可直接开发。
6. Docker 可稳定部署。
7. 更新容器不丢数据。
8. 实现简单清晰。
9. 方便后续扩展平台适配器。
10. 最后才考虑额外功能。

不得为了展示技术能力而偏离项目核心。
