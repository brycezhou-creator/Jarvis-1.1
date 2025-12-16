# 🚀 Zeabur 部署指南

> **项目**: Jarvis 教学系统 v1.1  
> **框架**: Vite + React + TypeScript  
> **GitHub**: https://github.com/brycezhou-creator/Jarvis-1.1

---

## 📋 前置准备

### ✅ 已完成
- [x] 项目已上传到 GitHub
- [x] 仓库地址: `https://github.com/brycezhou-creator/Jarvis-1.1`
- [x] 项目使用 Vite 构建

### 📦 项目信息
- **构建命令**: `npm run build`
- **输出目录**: `dist/`
- **Node 版本**: 建议 18.x 或更高
- **包管理器**: npm

---

## 🎯 部署步骤（5分钟完成）

### **Step 1: 登录 Zeabur**

1. **打开 Zeabur 官网**: https://zeabur.com
2. **点击右上角 "Sign In"**
3. **选择 "Continue with GitHub"**
   - 使用你的 GitHub 账号（`brycezhou-creator`）登录
   - 授权 Zeabur 访问你的仓库

---

### **Step 2: 创建新项目**

1. **登录后，点击 "New Project"**（或 "+" 按钮）
2. **选择 "Deploy from GitHub"**
3. **在仓库列表中找到 `Jarvis-1.1`**
   - 如果看不到，点击 "Configure GitHub App" 授权访问
4. **点击仓库名称进入配置页面**

---

### **Step 3: 配置部署设置**

#### **3.1 基础配置**

在配置页面，你会看到以下选项：

| 配置项 | 推荐值 | 说明 |
|--------|--------|------|
| **Name** | `jarvis-reading-system` | 项目名称（可自定义） |
| **Region** | `Asia Pacific (Tokyo)` | 选择离你最近的区域 |
| **Plan** | `Free` | 免费计划足够使用 |

#### **3.2 构建配置（重要！）**

Zeabur 会自动检测到这是一个 Vite 项目，但需要确认以下设置：

**Build Command**:
```bash
npm run build
```

**Output Directory**:
```
dist
```

**Install Command**:
```bash
npm install
```

**Root Directory**:
```
/（保持默认，项目在根目录）
```

#### **3.3 Node.js 版本**

在 "Environment Variables" 或 "Settings" 中：
- **Node Version**: `18` 或 `20`（推荐 18）

---

### **Step 4: 环境变量（可选）**

如果你的项目需要环境变量（如 API Key），在部署前添加：

1. **点击 "Environment Variables"** 标签
2. **添加变量**:
   ```
   GEMINI_API_KEY = your_api_key_here
   ```
   （根据你的实际需求添加）

**注意**: 本项目目前使用 mock 数据，可能不需要环境变量。

---

### **Step 5: 开始部署**

1. **检查所有配置无误后**
2. **点击 "Deploy"** 按钮
3. **等待构建完成**（约 2-5 分钟）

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
   - 查看 "Logs" 标签页的错误信息
   - 常见问题见下方 "故障排查"

---

## ✅ 部署成功

部署完成后，你会看到：

### **访问链接**

```
🎉 Your project is live at:
https://jarvis-reading-system-xxxxx.zeabur.app
```

**特点**:
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 永久链接（除非删除项目）
- ✅ 自动域名（可绑定自定义域名）

---

## 🔄 自动部署设置

### **默认行为**

Zeabur 默认会：
- ✅ 监听 `main` 分支的推送
- ✅ 自动触发重新部署
- ✅ 每次推送后 2-5 分钟自动更新

### **手动触发部署**

如果需要手动重新部署：
1. 进入项目页面
2. 点击 "Redeploy" 按钮
3. 选择要部署的分支（通常是 `main`）

---

## 🔧 高级配置

### **自定义域名（可选）**

1. **进入项目设置** → "Domains"
2. **点击 "Add Domain"**
3. **输入你的域名**（如 `jarvis.yourdomain.com`）
4. **按照提示配置 DNS**:
   - 添加 CNAME 记录
   - 指向 Zeabur 提供的地址

### **环境变量管理**

**生产环境变量**:
- 在项目设置中 → "Environment Variables"
- 添加变量后，点击 "Redeploy" 使生效

**不同环境**:
- Zeabur 支持多环境（Production, Preview）
- 可以为不同分支设置不同变量

---

## 🐛 故障排查

### **问题 1: 构建失败**

**错误信息**: `npm install` 失败

**解决方案**:
1. 检查 `package.json` 是否存在
2. 确认 Node 版本（建议 18+）
3. 查看构建日志中的具体错误

---

### **问题 2: 404 页面**

**错误信息**: 访问链接显示 404

**可能原因**:
- 输出目录配置错误
- 路由配置问题（React Router）

**解决方案**:
1. **检查输出目录**: 确保是 `dist`
2. **添加重写规则**（在 Zeabur 设置中）:
   ```
   Rewrite Rule: /*
   Rewrite To: /index.html
   ```
   或者创建 `vercel.json` 或 `zeabur.json` 配置文件（见下方）

---

### **问题 3: 路由不工作**

**症状**: 直接访问子路由（如 `/warmup`）显示 404

**解决方案**: 创建 `zeabur.json` 配置文件

在项目根目录创建 `zeabur.json`:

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

或者使用 `vercel.json`（Zeabur 也支持）:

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

---

### **问题 4: 静态资源加载失败**

**症状**: 图片、CSS 等资源 404

**解决方案**:
1. 检查 `vite.config.ts` 中的 `base` 配置
2. 确保资源路径使用相对路径
3. 检查构建输出中的资源路径

---

### **问题 5: 环境变量未生效**

**症状**: 代码中读取不到环境变量

**解决方案**:
1. 在 Zeabur 中添加环境变量
2. 点击 "Redeploy" 重新部署
3. 检查变量名是否正确（区分大小写）

---

## 📝 创建配置文件（推荐）

为了确保路由正常工作，建议在项目根目录创建配置文件：

### **创建 `zeabur.json`**

```bash
# 在项目根目录执行
cat > zeabur.json << 'EOF'
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
EOF
```

然后提交到 GitHub:
```bash
git add zeabur.json
git commit -m "Add Zeabur configuration for SPA routing"
git push origin main
# 或者使用你的 GitHub 个人访问令牌:
# git push https://YOUR_TOKEN@github.com/brycezhou-creator/Jarvis-1.1.git main
```

---

## 🎯 快速检查清单

部署前确认：

- [ ] GitHub 仓库已公开或已授权 Zeabur 访问
- [ ] `package.json` 中有 `build` 脚本
- [ ] `vite.config.ts` 配置正确
- [ ] 已创建 `zeabur.json`（用于路由重写）
- [ ] 环境变量已配置（如需要）

---

## 📚 相关资源

- **Zeabur 官方文档**: https://zeabur.com/docs
- **Vite 部署指南**: https://vitejs.dev/guide/static-deploy.html
- **React Router 部署**: https://reactrouter.com/en/main/start/overview

---

## 🆘 需要帮助？

如果遇到问题：

1. **查看构建日志**: 在 Zeabur 项目页面点击 "Logs"
2. **检查 GitHub Actions**: 确认代码已正确推送
3. **联系支持**: Zeabur 提供 Discord 社区支持

---

## ✅ 部署完成后的操作

1. **测试所有功能**:
   - 访问部署链接
   - 测试各个阶段（热身、技能、实战等）
   - 确认路由跳转正常

2. **分享链接**:
   - 将部署链接分享给团队成员
   - 链接格式: `https://your-project.zeabur.app`

3. **监控使用**:
   - 在 Zeabur 仪表板查看访问统计
   - 监控资源使用情况

---

**🎉 祝你部署顺利！**

如有任何问题，随时查看 Zeabur 的构建日志或联系支持。

