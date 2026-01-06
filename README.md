# React 源码调试项目 (Vite + React + TypeScript)

这是一个专门配置用于调试 React 源码的开发项目。项目基于 Vite 构建工具，提供了快速的开发体验和完整的调试环境。

## 🎯 项目特色

- ⚡ **Vite 超快速开发** - 极速冷启动和热更新
- 🔍 **完整的 Source Map 支持** - 便于调试编译后的代码和 React 源码
- 📦 **React 19 + TypeScript** - 最新的 React 版本和类型安全
- 🎨 **调试示例组件** - 展示 React 核心概念的实际应用
- 🛠️ **VS Code 调试配置** - 开箱即用的浏览器调试
- 📱 **HMR 热更新** - 修改代码即时看到效果，状态保留

## 📂 项目结构

```
react-source/
├── src/
│   ├── App.tsx                  # 主应用组件
│   ├── DebugReactSource.tsx     # React调试示例组件
│   ├── DebugReactSource.css     # 调试示例样式
│   ├── main.tsx                 # 应用入口
│   ├── index.css                # 全局样式
│   └── assets/                  # 资源文件
├── .vscode/
│   ├── launch.json              # 调试配置
│   └── tasks.json               # 任务配置
├── vite.config.ts               # Vite配置 (优化调试)
├── tsconfig.json                # TypeScript配置
├── package.json                 # 项目依赖
├── index.html                   # HTML入口
├── DEBUG_GUIDE.md               # 详细调试指南
└── README.md                    # 本文件
```

## 🚀 快速开始

### 1. 启动开发服务器

```bash
npm run dev
```

- 服务器会自动在 `http://localhost:5173` 启动
- 浏览器会自动打开项目

### 2. 打开浏览器开发者工具

按 `F12` 或右键 → 检查 打开开发者工具

### 3. 调试 React 源码

选择以下任一方式进行调试：

## 🔧 调试方式

### 方式 1: React DevTools (推荐) ⭐

最强大和直观的方式，可以看到完整的组件树和状态变化。

**安装扩展:**

- [Chrome - React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox - React Developer Tools](https://addons.mozilla.org/firefox/addon/react-devtools/)

**使用:**

1. 打开 DevTools (F12)
2. 找到 "Components" 标签页
3. 查看 React 组件树结构
4. 点击组件查看其 props 和 state
5. 使用 Profiler 标签分析性能

### 方式 2: VS Code 集成调试

项目已配置好 VS Code 调试启动器。

**启动调试:**

1. 在 VS Code 中按 `F5` 或使用 Run → Start Debugging
2. 选择浏览器 (Chrome/Edge/Firefox)
3. 选择任务 "Vite: 启动开发服务器"
4. 在代码中设置断点即可调试

**断点调试示例:**

```typescript
function handleClick() {
  debugger; // 浏览器会在这里停止
  setCount((c) => c + 1);
}
```

### 方式 3: 浏览器 DevTools Source 标签

直接在浏览器中查看和调试 React 源码。

**步骤:**

1. 打开 DevTools → Sources 标签
2. 左侧文件树 → localhost:5173 → node_modules/react
3. 在 React 源码中设置断点
4. 刷新页面或与 UI 交互以触发断点

**关键文件位置:**

- `node_modules/react/index.js` - React 主入口
- `node_modules/react/jsx-runtime.js` - JSX 运行时
- `node_modules/react-dom/index.js` - React DOM 入口

### 方式 4: 控制台日志调试

项目中的 `DebugReactSource` 组件包含了丰富的日志信息。

在浏览器 Console 标签中查看日志：

```
[React Debug] Component mounted
[React Debug] Count changed to: 1
[React Debug] State update from 0 to 1
```

## 📝 可用命令

```bash
# 启动开发服务器 (推荐)
npm run dev

# 生产构建 (生成优化的构建输出)
npm run build

# 本地预览生产构建
npm run preview

# 运行ESLint检查
npm run lint
```

## 🔍 调试示例说明

项目包含一个完整的 `DebugReactSource` 组件，演示了以下 React 概念：

### React Hooks

- **useState** - 管理组件状态（计数器示例）
- **useEffect** - 副作用处理、生命周期、清理函数
- **useRef** - 持久化变量而不触发重新渲染

### 状态更新机制

- **单次更新** - 点击按钮时更新一次状态
- **批量更新** - React 自动批处理多个状态更新
  ```typescript
  setCount((c) => c + 1);
  setCount((c) => c + 1); // 这两个调用会被批处理为一次渲染
  ```

### 组件生命周期

- 挂载 - `useEffect` 中的初始化
- 更新 - 状态变化时重新渲染
- 卸载 - `useEffect` 返回的清理函数

## ⚙️ Vite 配置详解

### Source Map 配置

```typescript
build: {
  sourcemap: true,  // 生成source map用于调试
  minify: false,    // 开发时不压缩代码
}
```

### 开发服务器配置

```typescript
server: {
  hmr: true,        // 热模块更新
  port: 5173,       // 服务器端口
  open: true,       // 自动打开浏览器
}
```

### React 别名配置

确保项目使用正确的 React 版本：

```typescript
resolve: {
  alias: {
    'react': path.resolve(__dirname, './node_modules/react'),
    'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
  }
}
```

## 💡 高级调试技巧

### 1. 在代码中插入调试器

```typescript
// 在任何地方添加debugger
const handleClick = () => {
  debugger; // 执行时浏览器会暂停
  setCount((c) => c + 1);
};
```

### 2. 查看 React 内部 Fiber 结构

在浏览器 Console 中执行：

```javascript
// $0 是当前选中的DOM元素
console.log($0._reactRootContainer._internalRoot.current);
```

### 3. 监听特定元素事件

```javascript
// 在Console中监听所有点击事件
$0.addEventListener("click", (e) => {
  console.log("Click event:", e);
});
```

### 4. 性能分析

- 在 React DevTools 中打开 "Profiler" 标签
- 点击记录按钮
- 与应用交互
- 查看组件渲染时间和次数

### 5. 条件断点

在 Source 标签的断点上右键，设置条件：

```javascript
count > 5; // 仅当count大于5时暂停
```

## 🔄 热模块更新 (HMR)

Vite 提供了快速的 HMR 支持：

- ✅ 修改 `src/` 中的代码时自动刷新
- ✅ React 状态在 HMR 时被保留（via React Fast Refresh）
- ✅ 无需手动刷新页面或丢失应用状态

**试试看:**

1. 修改 `src/App.tsx` 中的文本
2. 保存文件
3. 浏览器会立即更新，组件状态保留

## ❓ 常见问题

**Q: 我看不到 React DevTools 图标**  
A: 确保已安装扩展并允许它访问本地文件。刷新页面试试。

**Q: 如何调试生产构建?**  
A: 运行 `npm run build` 后执行 `npm run preview`。注意生产构建会压缩代码。

**Q: Source Map 无法工作?**  
A: 确保 `vite.config.ts` 中 `sourcemap: true` 已启用。刷新浏览器 DevTools。

**Q: HMR 不工作?**  
A: 检查浏览器 Console 有无错误。尝试手动刷新页面 (Ctrl+R)。

## 📚 相关资源

- 📖 [React 官方文档](https://react.dev)
- 🛠️ [React DevTools 指南](https://react-devtools.io)
- ⚡ [Vite 官方文档](https://vite.dev)
- 📦 [React 源码仓库](https://github.com/facebook/react)
- 🔗 [Vite React 插件](https://github.com/vitejs/vite-plugin-react)

## 📖 详细调试指南

更详细的调试说明请查看 [DEBUG_GUIDE.md](./DEBUG_GUIDE.md)

包含内容：

- 进阶调试技巧
- 调试自定义 React 版本
- 性能优化指南
- 常见调试问题解决

## 📄 许可证

MIT

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
