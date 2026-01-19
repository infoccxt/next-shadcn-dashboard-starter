# Vercel 环境变量配置清单

## 📋 复制以下内容到 Vercel

在 Vercel 部署时，点击 **Environment Variables**，逐个添加以下变量：

---

## ✅ 必需环境变量

### Clerk 认证配置

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_ZGl2aW5lLWFuY2hvdnktMS5jbGVyay5hY2NvdW50cy5kZXYk

CLERK_SECRET_KEY=sk_test_1q64aaHNyX7CzKtlFSQpXdHZf1OUK3akJ9AIX8cwKJ

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in

NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up

NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard

NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

---

## 🔧 可选环境变量

### 演示模式 (可选)

```bash
DEMO_BYPASS_AUTH=1
```

### 应用 URL (部署后更新)

```bash
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### 禁用 Sentry (推荐)

```bash
NEXT_PUBLIC_SENTRY_DISABLED=true
```

---

## 📝 在 Vercel Dashboard 添加步骤

### 方式 1: 部署时添加 (推荐)

1. 在 Vercel 导入项目后，点击 **Environment Variables**
2. 逐个添加上述变量：
   - **Key**: 变量名 (例如: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`)
   - **Value**: 变量值 (复制上面的值)
   - **Environments**: 勾选 `Production`, `Preview`, `Development`
3. 点击 **Add** 添加每个变量
4. 全部添加完成后，点击 **Deploy**

### 方式 2: 部署后添加

1. 进入项目 → **Settings** → **Environment Variables**
2. 点击 **Add New**
3. 添加每个变量
4. 保存后，进入 **Deployments**
5. 点击最新部署的 **⋯** → **Redeploy**

---

## 🎯 快速复制粘贴格式

可以一次性复制以下内容，然后在 Vercel 中逐行粘贴：

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_ZGl2aW5lLWFuY2hvdnktMS5jbGVyay5hY2NvdW50cy5kZXYk
CLERK_SECRET_KEY=sk_test_1q64aaHNyX7CzKtlFSQpXdHZf1OUK3akJ9AIX8cwKJ
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
DEMO_BYPASS_AUTH=1
NEXT_PUBLIC_SENTRY_DISABLED=true
```

---

## ⚠️ 注意事项

1. **不要提交 `.env.local` 到 Git**

   - 这个文件已经在 `.gitignore` 中
   - 环境变量包含敏感信息，不应上传到 GitHub

2. **部署后更新 Clerk 域名**

   - 访问 [Clerk Dashboard](https://dashboard.clerk.com/)
   - 进入您的应用 → **Domains**
   - 添加 Vercel 生成的域名 (例如: `your-app.vercel.app`)

3. **变量生效时间**
   - 添加/修改环境变量后需要重新部署才能生效
   - 在 **Deployments** 找到最新部署，点击 **Redeploy**

---

## 🔍 验证环境变量

部署成功后，可以通过以下方式验证：

1. **查看部署日志**

   - 进入 **Deployments** → 点击最新部署
   - 查看 **Build Logs**，确认没有环境变量相关错误

2. **测试 Clerk 登录**

   - 访问: `https://your-app.vercel.app/auth/sign-in`
   - 如果能看到 Clerk 登录页面，说明配置成功

3. **检查浏览器控制台**
   - 打开浏览器开发者工具
   - 查看 Console 是否有 Clerk 相关错误

---

## 🚨 常见问题

### Q: Clerk 登录页面显示错误

**解决方案:**

1. 检查 `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` 是否正确
2. 确认在 Clerk Dashboard 添加了 Vercel 域名
3. 检查是否勾选了 `Production` 环境

### Q: 环境变量添加后不生效

**解决方案:**

1. 确认已经 **Redeploy** 项目
2. 检查变量名是否拼写正确（区分大小写）
3. 清除浏览器缓存后重试

### Q: 本地开发时环境变量冲突

**解决方案:**

- 本地使用 `.env.local` 文件
- Vercel 使用 Dashboard 中配置的环境变量
- 两者互不影响

---

## 下一步

1. ✅ 复制上述环境变量
2. ✅ 在 Vercel 添加环境变量
3. ✅ 点击 Deploy 开始部署
4. ✅ 部署成功后测试 Clerk 登录
5. ✅ 在 Clerk Dashboard 添加生产域名
