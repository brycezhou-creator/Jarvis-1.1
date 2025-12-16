# 🚀 Vercel 部署指南

> **项目**: Jarvis 教学系统 v1.1  
> **框架**: Vite + React + TypeScript  
> **GitHub**: https://github.com/brycezhou-creator/Jarvis-1.1

---

## 📋 前置准备

### ✅ 已完成
- [x] 项目已上传到 GitHub
- [x] 仓库地址: `https://github.com/brycezhou-creator/Jarvis-1.1`
- [x] 项目使用 Vite 构建
- [x] 已创建 `vercel.json` 配置文件

### 📦 项目信息
- **构建命令**: `npm run build`
- **输出目录**: `dist/`
- **Node 版本**: 自动检测（建议 18.x+）
- **包管理器**: npm

---

## 🎯 部署步骤（3分钟完成）

### **方法 1: 通过网页部署（推荐，最简单）**

#### **Step 1: 登录 Vercel**

1. **打开 Vercel 官网**: https://vercel.com
2. **点击右上角 "Sign Up" 或 "Log In"**
3. **选择 "Continue with GitHub"**
   - 使用你的 GitHub 账号（`brycezhou-creator`）登录
   - 授权 Vercel 访问你的仓库

---

#### **Step 2: 导入项目**

1. **登录后，点击 "Add New..." → "Project"**
2. **在 "Import Git Repository" 中找到 `Jarvis-1.1`**
   - 如果看不到，点击 "Adjust GitHub App Permissions" 授权访问
3. **点击仓库名称进入配置页面**

---

#### **Step 3: 配置项目（通常自动检测）**

Vercel 会自动检测到这是一个 Vite 项目，配置如下：

| 配置项 | 自动检测值 | 说明 |
|--------|-----------|------|
| **Framework Preset** | `Vite` | 自动识别 |
| **Root Directory** | `./` | 项目根目录 |
| **Build Command** | `npm run build` | 自动设置 |
| **Output Directory** | `dist` | 自动设置 |
| **Install Command** | `npm install` | 自动设置 |

**✅ 通常不需要修改任何设置，直接点击 "Deploy" 即可！**

---

#### **Step 4: 环境变量（可选）**

如果你的项目需要环境变量（如 API Key），在部署前添加：

1. **在配置页面，展开 "Environment Variables"**
2. **添加变量**:
   ```
   GEMINI_API_KEY = your_api_key_here
   ```
   （根据你的实际需求添加）

**注意**: 本项目目前使用 mock 数据，可能不需要环境变量。

---

#### **Step 5: 开始部署**

1. **检查所有配置无误后**
2. **点击 "Deploy" 按钮**
3. **等待构建完成**（约 1-3 分钟）

---

### **方法 2: 使用 Vercel CLI（命令行）**

如果你喜欢用命令行：

#### **Step 1: 安装 Vercel CLI**

```bash
npm install -g vercel
```

#### **Step 2: 登录**

```bash
vercel login
```

#### **Step 3: 部署**

在项目根目录执行：

```bash
cd /Users/zhouxingjian/Desktop/s9-reading---project-jarvis
vercel
```

按照提示操作：
- 是否链接到现有项目？选择 `N`（首次部署）
- 项目名称？输入 `jarvis-reading-system`（或保持默认）
- 是否覆盖设置？选择 `Y`

#### **Step 4: 生产环境部署**

```bash
vercel --prod
```

---

## 📊 部署过程监控

部署过程中，你可以看到：

1. **构建日志**:
   ```
   Installing dependencies...
   Running build command...
   Building for production...
   ```

2. **构建进度**:
   - ⏳ Installing (安装依赖)
   - 🔨 Building (构建项目)
   - 🚀 Deploying (部署中)
   - ✅ Success (部署成功)

3. **如果出错**:
   - 查看 "Deployment Logs" 中的错误信息
   - 常见问题见下方 "故障排查"

---

## ✅ 部署成功

部署完成后，你会看到：

### **访问链接**

```
🎉 Your project is live at:
https://jarvis-reading-system.vercel.app
```

**特点**:
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 永久链接（除非删除项目）
- ✅ 自动域名（可绑定自定义域名）
- ✅ 每次 Git 推送自动重新部署

---

## 🔄 自动部署设置

### **默认行为**

Vercel 默认会：
- ✅ 监听 `main` 分支的推送
- ✅ 自动触发重新部署
- ✅ 每次推送后 1-3 分钟自动更新
- ✅ 为每个 Pull Request 创建预览部署

### **手动触发部署**

如果需要手动重新部署：
1. 进入项目页面（Vercel Dashboard）
2. 点击 "Deployments" 标签
3. 点击右上角 "Redeploy" 按钮
4. 选择要部署的分支（通常是 `main`）

---

## 🔧 高级配置

### **自定义域名（可选）**

1. **进入项目设置** → "Domains"
2. **点击 "Add Domain"**
3. **输入你的域名**（如 `jarvis.yourdomain.com`）
4. **按照提示配置 DNS**:
   - 添加 CNAME 记录
   - 指向 `cname.vercel-dns.com`

### **环境变量管理**

**生产环境变量**:
- 在项目设置中 → "Settings" → "Environment Variables"
- 添加变量后，点击 "Redeploy" 使生效

**不同环境**:
- Vercel 支持多环境（Production, Preview, Development）
- 可以为不同分支设置不同变量

### **构建优化**

在项目设置中，可以配置：
- **Build Command**: 自定义构建命令
- **Output Directory**: 自定义输出目录
- **Install Command**: 自定义安装命令
- **Node.js Version**: 指定 Node 版本

---

## 🐛 故障排查

### **问题 1: 构建失败**

**错误信息**: `npm install` 失败 或 `npm run build` 失败

**解决方案**:
1. 检查 `package.json` 是否存在
2. 确认 Node 版本（Vercel 自动使用 18.x）
3. 查看构建日志中的具体错误
4. 尝试在本地运行 `npm run build` 测试

---

### **问题 2: 404 页面**

**错误信息**: 访问链接显示 404 或刷新页面后 404

**可能原因**:
- 路由配置问题（React Router）
- `vercel.json` 配置缺失

**解决方案**:
1. **确认 `vercel.json` 存在**（已创建）
2. **检查配置内容**:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```
3. **重新部署**: 在 Vercel Dashboard 点击 "Redeploy"

---

### **问题 3: 路由不工作**

**症状**: 直接访问子路由（如 `/warmup`）显示 404

**解决方案**: 
- ✅ 已创建 `vercel.json` 配置文件
- 如果仍有问题，检查 `vercel.json` 是否正确提交到 GitHub
- 重新部署项目

---

### **问题 4: 静态资源加载失败**

**症状**: 图片、CSS 等资源 404

**解决方案**:
1. 检查 `vite.config.ts` 中的 `base` 配置
2. 确保资源路径使用相对路径
3. 检查构建输出中的资源路径
4. 确认 `dist/` 目录包含所有资源

---

### **问题 5: 环境变量未生效**

**症状**: 代码中读取不到环境变量

**解决方案**:
1. 在 Vercel 中添加环境变量
2. 点击 "Redeploy" 重新部署
3. 检查变量名是否正确（区分大小写）
4. 在代码中使用 `import.meta.env.VITE_XXX`（Vite 环境变量）

---

### **问题 6: 部署速度慢**

**可能原因**:
- 依赖包太多
- 构建时间过长

**优化建议**:
1. 使用 `.vercelignore` 排除不必要的文件
2. 优化依赖（移除未使用的包）
3. 使用 Vercel 的缓存功能

---

## 📝 配置文件说明

### **`vercel.json`**

已创建在项目根目录，包含：

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**作用**:
- `rewrites`: 将所有路由重定向到 `index.html`（SPA 必需）
- `buildCommand`: 构建命令（可选，Vercel 会自动检测）
- `outputDirectory`: 输出目录（可选，Vercel 会自动检测）
- `framework`: 框架类型（可选，Vercel 会自动检测）

---

## 🎯 快速检查清单

部署前确认：

- [ ] GitHub 仓库已公开或已授权 Vercel 访问
- [ ] `package.json` 中有 `build` 脚本
- [ ] `vite.config.ts` 配置正确
- [ ] 已创建 `vercel.json`（用于路由重写）
- [ ] 环境变量已配置（如需要）

---

## 📚 相关资源

- **Vercel 官方文档**: https://vercel.com/docs
- **Vite 部署指南**: https://vitejs.dev/guide/static-deploy.html
- **React Router 部署**: https://reactrouter.com/en/main/start/overview
- **Vercel CLI 文档**: https://vercel.com/docs/cli

---

## 🆘 需要帮助？

如果遇到问题：

1. **查看构建日志**: 在 Vercel Dashboard → "Deployments" → 点击部署 → "Build Logs"
2. **检查 GitHub Actions**: 确认代码已正确推送
3. **联系支持**: Vercel 提供 Discord 社区支持
4. **文档搜索**: https://vercel.com/docs

---

## ✅ 部署完成后的操作

1. **测试所有功能**:
   - 访问部署链接
   - 测试各个阶段（热身、技能、实战等）
   - 确认路由跳转正常
   - 测试刷新页面是否正常

2. **分享链接**:
   - 将部署链接分享给团队成员
   - 链接格式: `https://your-project.vercel.app`

3. **监控使用**:
   - 在 Vercel Dashboard 查看访问统计
   - 监控资源使用情况
   - 查看部署历史

4. **设置自定义域名**（可选）:
   - 在项目设置中添加自定义域名
   - 配置 DNS 记录

---

## 🔄 更新项目

当你修改代码后，推送到 GitHub：

```bash
cd /Users/zhouxingjian/Desktop/s9-reading---project-jarvis

# 1. 添加更改
git add .

# 2. 提交
git commit -m "更新说明"

# 3. 推送到 GitHub
git push origin main
```

**Vercel 会自动检测到推送，并在 1-3 分钟内自动重新部署！** 🚀

---

## 💡 提示

- ✅ Vercel 免费计划足够个人项目使用
- ✅ 自动 HTTPS、CDN、全球加速
- ✅ 每次 Git 推送自动部署
- ✅ 为每个 PR 创建预览环境
- ✅ 支持回滚到之前的部署版本

---

**🎉 祝你部署顺利！**

如有任何问题，随时查看 Vercel 的构建日志或联系支持。

