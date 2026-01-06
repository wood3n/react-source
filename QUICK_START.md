# 🎯 项目快速指南

## 项目概览

这是一个完全配置好的 **React 源码调试项目**，使用 Vite 构建工具，提供：

- ⚡ 超快的开发体验（HMR 热更新）
- 🔍 完整的 Source Map 调试支持
- 📦 React 19 + TypeScript
- 🎨 调试示例组件
- 🛠️ VS Code 开箱即用的调试配置

## ⚡ 快速启动 (3 步)

### 1️⃣ 打开终端进入项目目录

```bash
cd e:\code\react-source
```

### 2️⃣ 启动开发服务器

**Windows:**

```bash
start.bat
```

**Mac/Linux:**

```bash
bash start.sh
```

**或直接运行:**

```bash
npm run dev
```

### 3️⃣ 打开浏览器

- 浏览器会自动打开 `http://localhost:5173`
- 按 `F12` 打开开发者工具

## 🔧 调试方式对比

| 方式                    | 推荐度     | 优点                   | 缺点         |
| ----------------------- | ---------- | ---------------------- | ------------ |
| **React DevTools 扩展** | ⭐⭐⭐⭐⭐ | 最直观，看组件树和状态 | 需安装扩展   |
| **VS Code 调试**        | ⭐⭐⭐⭐   | 集成 IDE，断点调试     | 需配置启动   |
| **浏览器 Source 标签**  | ⭐⭐⭐     | 无需扩展，源码级调试   | 操作相对复杂 |
| **Console 日志**        | ⭐⭐       | 快速诊断               | 信息有限     |

## 🚀 推荐的调试流程

### 第一次使用？按此流程：

1. **安装 React DevTools 扩展** (5 分钟)
   - [Chrome 扩展](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
   - [Firefox 扩展](https://addons.mozilla.org/firefox/addon/react-devtools/)
2. **启动项目** (`npm run dev`)

3. **打开 DevTools** (F12) → Components 标签

4. **查看组件树和状态变化**

### 要进行源码级调试？

1. 打开 DevTools → Sources 标签
2. 左侧 localhost:5173 → node_modules → react
3. 在 React 源码中设置断点
4. 与 UI 交互触发断点

## 📂 重要文件说明

| 文件                       | 说明                                 |
| -------------------------- | ------------------------------------ |
| `src/App.tsx`              | 主应用组件                           |
| `src/DebugReactSource.tsx` | ⭐ 调试示例组件，演示 React 核心概念 |
| `vite.config.ts`           | Vite 配置，已优化调试                |
| `.vscode/launch.json`      | VS Code 调试配置                     |
| `README.md`                | 详细项目文档                         |
| `DEBUG_GUIDE.md`           | 深入调试指南                         |

## 💡 常用命令

```bash
# 启动开发服务器 (推荐首先运行)
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
```

## 🔍 如何调试示例组件

项目包含一个完整的调试示例：`src/DebugReactSource.tsx`

**它演示了：**

- ✅ useState 状态管理
- ✅ useEffect 生命周期和副作用
- ✅ useRef 持久化数据
- ✅ 单次和批量状态更新
- ✅ 组件挂载、更新、卸载

**调试步骤：**

1. 运行 `npm run dev`
2. 打开浏览器 DevTools (F12)
3. 切换到 Components 标签
4. 在组件树中找到 `DebugReactSource`
5. 点击按钮观察状态变化
6. 在 Console 中查看调试日志

## ❓ 常见问题

### Q: 打不开项目？

A: 确保：

- Node.js 已安装 (`node --version`)
- 在项目目录运行 `npm install`
- 运行 `npm run dev`

### Q: React DevTools 看不到？

A:

- 确保扩展已安装
- 刷新浏览器页面
- 检查浏览器许可设置

### Q: 修改代码无法热更新？

A:

- 检查浏览器 Console 是否有错误
- 刷新页面 (Ctrl+R)
- 检查 Vite 服务器是否运行中

### Q: 想调试真实 React 项目？

A:

- 安装 [React DevTools](https://react-devtools.io)
- 这个项目只是演示环境，应用到实际项目即可

## 📚 学习资源

| 资源           | 链接                              |
| -------------- | --------------------------------- |
| React 官方文档 | https://react.dev                 |
| React DevTools | https://react-devtools.io         |
| Vite 官方文档  | https://vite.dev                  |
| React 源码仓库 | https://github.com/facebook/react |

## 🎓 进阶功能

想要更深入了解？查看：

- 📖 [DEBUG_GUIDE.md](./DEBUG_GUIDE.md) - 详细调试指南
- 📖 [README.md](./README.md) - 完整项目文档

## ✨ 项目特性总结

```
项目配置
├── ✅ Vite超快开发服务器
├── ✅ Source Map调试支持
├── ✅ React Fast Refresh (HMR)
├── ✅ TypeScript支持
├── ✅ ESLint代码检查
├── ✅ 调试示例组件
└── ✅ VS Code调试配置

调试工具
├── ✅ React DevTools扩展
├── ✅ 浏览器开发者工具
├── ✅ VS Code调试器
└── ✅ 源码级调试支持
```

---

**祝你调试愉快！** 🎉

有任何问题，查看[DEBUG_GUIDE.md](./DEBUG_GUIDE.md)或[README.md](./README.md)获取详细帮助。
