# Cloudflare Pages 部署指南

## 部署方式对比

您的项目使用了 **Clerk 认证** 和 **服务器端渲染 (SSR)**，需要选择合适的部署方式：

| 方式                       | 适用场景     | 配置难度   | 功能支持    |
| -------------------------- | ------------ | ---------- | ----------- |
| **Cloudflare Pages (Git)** | SSR 应用     | ⭐️ 简单   | ✅ 完整支持 |
| **Vercel (推荐)**          | Next.js 原生 | ⭐️ 最简单 | ✅ 完整支持 |

---

## 方案 A: Cloudflare Pages 部署 (推荐)

### 步骤 1: 在 Cloudflare Dashboard 创建项目

1. **登录 Cloudflare**

   - 访问: https://dash.cloudflare.com/
   - 进入 **Workers & Pages**

2. **连接 GitHub 仓库**
   - 点击 **Create application** → **Pages** → **Connect to Git**
   - 选择 **GitHub**
   - 授权 Cloudflare 访问
   - 选择仓库: `infoccxt/palantir-std`

### 步骤 2: 配置构建设置

```yaml
项目设置:
  Project name: my-saas
  Production branch: main

构建配置:
  Framework preset: Next.js
  Build command: npm run build
  Build output directory: .next
  Root directory: (留空)

环境变量:
  NODE_VERSION: 20

  # Clerk 认证 (必需)
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: pk_test_...
  CLERK_SECRET_KEY: sk_test_...

  # Sentry (可选 - 如果不需要可禁用)
  NEXT_PUBLIC_SENTRY_DISABLED: true

  # 其他环境变量
  NEXT_PUBLIC_APP_URL: https://my-saas.pages.dev
```

### 步骤 3: 部署

点击 **Save and Deploy**，Cloudflare 将:

1. 克隆您的仓库
2. 安装依赖 (`npm install`)
3. 构建项目 (`npm run build`)
4. 部署到全球 CDN

部署完成后，您将获得:

- **生产环境**: `https://my-saas.pages.dev`
- **预览环境**: 每个 PR 自动生成预览链接

---

## 方案 B: Vercel 部署 (最简单)

Vercel 是 Next.js 官方推荐平台，配置更简单:

### 快速部署

1. 访问: https://vercel.com/new
2. 导入 GitHub 仓库: `infoccxt/palantir-std`
3. 配置环境变量 (与上面相同)
4. 点击 **Deploy**

### 优势

- ✅ 零配置 - Vercel 自动检测 Next.js
- ✅ 完美支持 Clerk, Sentry 等集成
- ✅ 更好的开发体验和性能
- ✅ 免费额度充足

---

## 环境变量说明

### 必需环境变量

```bash
# Clerk 认证
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Node.js 版本
NODE_VERSION=20
```

### 可选环境变量

```bash
# 禁用 Sentry (如果不需要)
NEXT_PUBLIC_SENTRY_DISABLED=true

# Sentry 配置 (如果需要)
NEXT_PUBLIC_SENTRY_ORG=your-org
NEXT_PUBLIC_SENTRY_PROJECT=your-project
SENTRY_AUTH_TOKEN=your-token

# 应用 URL
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## 自定义域名

### Cloudflare Pages

1. 进入项目 → **Custom domains**
2. 点击 **Set up a custom domain**
3. 输入域名 (例如: `app.yourdomain.com`)
4. 按提示添加 CNAME 记录到您的 DNS

### Vercel

1. 进入项目 → **Settings** → **Domains**
2. 输入域名
3. 按提示配置 DNS

---

## 持续部署 (CI/CD)

部署后，每次推送代码到 GitHub:

- **推送到 `main` 分支** → 自动部署到生产环境
- **创建 Pull Request** → 自动生成预览环境

---

## 常见问题

### Q: Clerk 认证在 Cloudflare 上工作吗?

A: ✅ 是的，Clerk 完全支持 Cloudflare Pages 和 Vercel。

### Q: 如何查看构建日志?

A: 在 Cloudflare Dashboard 或 Vercel Dashboard 的 **Deployments** 标签查看。

### Q: 构建失败怎么办?

A: 检查:

1. 环境变量是否正确设置
2. `package.json` 中的依赖是否完整
3. 构建日志中的错误信息

### Q: 如何回滚到之前的版本?

A:

- **Cloudflare**: 在 Deployments 找到之前的版本，点击 **Rollback**
- **Vercel**: 在 Deployments 找到之前的版本，点击 **Promote to Production**

---

## 推荐选择

根据您的项目特点:

**推荐使用 Vercel** ⭐️

- Next.js 官方平台
- 零配置，开箱即用
- 完美支持所有 Next.js 功能
- 免费额度充足

**如果需要使用 Cloudflare:**

- 可以使用 Cloudflare Pages (需要配置 `@cloudflare/next-on-pages`)
- 或使用 Cloudflare Workers (更复杂但功能完整)

---

## 下一步

1. 选择部署平台 (Vercel 或 Cloudflare)
2. 配置环境变量
3. 连接 GitHub 仓库
4. 点击部署
5. 等待构建完成
6. 访问生成的 URL

部署后记得测试:

- ✅ Clerk 登录/注册
- ✅ 所有页面正常访问
- ✅ API 路由正常工作
