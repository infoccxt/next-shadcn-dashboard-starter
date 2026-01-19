# Vercel 部署指南

## 🚀 快速部署 (5分钟)

Vercel 是 Next.js 官方推荐的部署平台，零配置开箱即用。

---

## 步骤 1: 导入 GitHub 仓库

### 1.1 访问 Vercel

访问: **https://vercel.com/new**

### 1.2 登录/注册

使用 GitHub 账号登录 Vercel

### 1.3 导入仓库

1. 点击 **Import Git Repository**
2. 找到并选择: `infoccxt/palantir-std`
3. 点击 **Import**

---

## 步骤 2: 配置项目

### 2.1 项目设置

```yaml
Project Name: my-saas (或自定义名称)
Framework Preset: Next.js (自动检测)
Root Directory: ./
```

### 2.2 构建设置 (自动检测，无需修改)

```yaml
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

### 2.3 环境变量 (重要!)

点击 **Environment Variables**，添加以下变量：

#### 必需变量:

```bash
# Clerk 认证
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_secret_here

# 应用 URL (部署后更新)
NEXT_PUBLIC_APP_URL=https://my-saas.vercel.app
```

#### 可选变量:

```bash
# 禁用 Sentry (如果暂时不需要)
NEXT_PUBLIC_SENTRY_DISABLED=true

# 如果需要 Sentry
NEXT_PUBLIC_SENTRY_ORG=your-org
NEXT_PUBLIC_SENTRY_PROJECT=your-project
SENTRY_AUTH_TOKEN=your-token
```

---

## 步骤 3: 部署

1. 点击 **Deploy** 按钮
2. 等待构建完成 (约 2-3 分钟)
3. 部署成功后获得 URL

**生产环境 URL**: `https://my-saas.vercel.app`

---

## 步骤 4: 配置 Clerk 域名

部署成功后，需要将 Vercel 域名添加到 Clerk:

1. 访问 [Clerk Dashboard](https://dashboard.clerk.com/)
2. 进入您的应用 → **Domains**
3. 添加域名: `my-saas.vercel.app`
4. 保存设置

---

## 自动化部署 (CI/CD)

部署完成后，Vercel 自动配置 CI/CD:

- ✅ **推送到 `main` 分支** → 自动部署到生产环境
- ✅ **创建 Pull Request** → 自动生成预览环境
- ✅ **每个 PR 评论** → 包含预览链接

---

## 自定义域名

### 添加自定义域名

1. 进入 Vercel 项目 → **Settings** → **Domains**
2. 输入您的域名 (例如: `app.yourdomain.com`)
3. 按照提示配置 DNS

### DNS 配置示例

在您的域名 DNS 提供商添加:

```
Type: CNAME
Name: app
Value: cname.vercel-dns.com
```

### 更新 Clerk 域名

添加自定义域名后，在 Clerk Dashboard 同步更新域名设置。

---

## 环境变量管理

### 查看/编辑环境变量

1. 进入项目 → **Settings** → **Environment Variables**
2. 可以针对不同环境设置:
   - **Production**: 生产环境
   - **Preview**: 预览环境 (PR)
   - **Development**: 本地开发

### 更新环境变量后

需要手动重新部署:

1. 进入 **Deployments**
2. 找到最新部署
3. 点击 **Redeploy**

---

## 监控和日志

### 查看部署日志

1. 进入 **Deployments**
2. 点击任意部署
3. 查看 **Build Logs** 和 **Function Logs**

### 实时日志 (Runtime Logs)

1. 进入项目首页
2. 查看 **Recent Function Logs**
3. 查看 API 路由和服务端错误

---

## 性能优化

### 启用 Analytics

1. 进入 **Analytics** 标签
2. 启用 **Web Analytics** (免费)
3. 查看:
   - 页面访问量
   - Core Web Vitals
   - 实时访客

### 启用 Speed Insights

1. 进入 **Speed Insights**
2. 启用功能
3. 查看实际用户性能数据

---

## 回滚部署

如果新版本有问题，可以快速回滚:

1. 进入 **Deployments**
2. 找到之前的稳定版本
3. 点击 **⋯** → **Promote to Production**

---

## 团队协作

### 邀请团队成员

1. 进入 **Settings** → **Team**
2. 点击 **Invite Member**
3. 输入邮箱地址

### 权限管理

可以设置不同角色:

- **Owner**: 完全控制
- **Member**: 部署和查看
- **Viewer**: 仅查看

---

## 常见问题

### Q: 构建失败怎么办?

**检查:**

1. 查看 Build Logs 中的错误信息
2. 确认环境变量是否正确设置
3. 本地运行 `npm run build` 测试

### Q: 如何查看错误日志?

访问 **Deployments** → 点击部署 → **Function Logs**

### Q: 如何禁用自动部署?

**Settings** → **Git** → 取消勾选 **Auto Deploy**

### Q: 预览环境如何访问?

每个 PR 会自动生成预览链接，在 PR 评论中查看。

### Q: 如何设置环境变量只在生产环境生效?

添加环境变量时，只勾选 **Production** 环境。

---

## 成本说明

### Hobby 计划 (免费)

- ✅ 无限项目
- ✅ 无限部署
- ✅ 100GB 带宽/月
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 预览环境

### Pro 计划 ($20/月)

需要升级的场景:

- 超过 100GB 带宽
- 需要更快构建速度
- 需要密码保护
- 商业用途

---

## 下一步检查清单

部署成功后，验证以下功能:

- [ ] 访问生产 URL，检查首页加载
- [ ] 测试 Clerk 登录/注册功能
- [ ] 检查所有页面路由正常
- [ ] 验证数据连接页面功能
- [ ] 测试本体管理功能
- [ ] 检查控制台是否有错误
- [ ] 在 Clerk Dashboard 添加生产域名
- [ ] 更新 `NEXT_PUBLIC_APP_URL` 环境变量

---

## 有用的链接

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Vercel 文档**: https://vercel.com/docs
- **Next.js on Vercel**: https://vercel.com/docs/frameworks/nextjs
- **Clerk + Vercel**: https://clerk.com/docs/deployments/vercel
- **Sentry + Vercel**: https://docs.sentry.io/platforms/javascript/guides/nextjs/

---

## 技术支持

遇到问题可以:

1. 查看 Vercel 文档: https://vercel.com/docs
2. Vercel 社区: https://github.com/vercel/vercel/discussions
3. Clerk 文档: https://clerk.com/docs
4. Next.js 文档: https://nextjs.org/docs
