# React 源码调试项目

这是一个专门配置用于调试 React 源码的 Vite + React 项目。

## 项目特点

✅ **Vite 快速开发服务器** - 极快的冷启动和 HMR 热更新  
✅ **Source Map 支持** - 便于调试编译后的代码  
✅ **TypeScript 支持** - 提供更好的开发体验  
✅ **React DevTools 集成就绪** - 直接调试 React 组件树  
✅ **调试示例组件** - 演示 React 核心概念的实际调用

## 项目结构

```
react-source/
├── src/
│   ├── App.tsx                  # 主应用组件
│   ├── DebugReactSource.tsx     # React源码调试示例组件
│   ├── DebugReactSource.css     # 调试示例样式
│   ├── main.tsx                 # 应用入口点
│   ├── index.css                # 全局样式
│   └── assets/                  # 资源文件
├── vite.config.ts               # Vite配置文件 (已优化调试)
├── tsconfig.json                # TypeScript配置
├── package.json                 # 项目依赖配置
└── index.html                   # HTML入口文件
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:5173` 运行

### 3. 打开浏览器

- 自动打开 `http://localhost:5173`
- 按 `F12` 打开开发者工具

## 调试 React 源码

### 方法 1: 使用 React DevTools (推荐)

1. **安装浏览器扩展**

   - Chrome: [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
   - Firefox: [React Developer Tools](https://addons.mozilla.org/firefox/addon/react-devtools/)

2. **打开 DevTools**

   - 在浏览器开发者工具中会显示新的 "Components" 和 "Profiler" 标签页

3. **调试组件**
   - 查看组件树结构
   - 检查 props 和 state 值
   - 跟踪组件的挂载、更新、卸载生命周期
   - 使用 Profiler 分析性能

### 方法 2: 使用浏览器开发者工具 Source 标签页

1. 打开 DevTools → Sources 标签页
2. 在左侧找到 `localhost:5173` → `node_modules/react`
3. 在源码中设置断点
4. 单步调试 React 内部逻辑

**关键文件:**

- `react/index.js` - React 主入口
- `react/jsx-runtime.js` - JSX 转换运行时
- `react-dom/index.js` - React DOM 主入口

### 方法 3: 控制台日志调试

示例组件 `DebugReactSource.tsx` 中包含了自定义日志：

```javascript
console.log("[React Debug] State update from ${c} to ${newValue}");
```

在浏览器 Console 标签页中查看这些日志。

## Vite 配置说明

### Source Map 配置

```typescript
build: {
  sourcemap: true,    // 生成source map
  minify: false,      // 不最小化代码
}
```

### 开发服务器配置

```typescript
server: {
  hmr: true,          // 启用热模块更新
  port: 5173,         // 开发服务器端口
  open: true,         // 自动打开浏览器
}
```

### 别名配置

通过别名确保应用使用正确的 React 版本：

```typescript
resolve: {
  alias: {
    'react': path.resolve(__dirname, './node_modules/react'),
    'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
  }
}
```

## 调试示例

项目包含 `DebugReactSource` 组件，演示以下 React 特性：

### 1. Hooks 状态管理

- `useState` - 管理组件状态
- `useEffect` - 副作用处理和清理
- `useRef` - 持久化实例值

### 2. 状态更新

- 单次更新
- 批量更新（React 自动批处理）

### 3. 组件生命周期

- 挂载
- 更新
- 卸载

## 常用 npm 命令

```bash
# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 本地预览构建结果
npm run preview

# 运行ESLint检查
npm run lint
```

## 调试技巧

### 1. 断点调试

```javascript
// 在代码中添加debugger语句
debugger;
// 然后浏览器会在执行到这里时暂停
```

### 2. 性能分析

- 在 React DevTools 中使用 Profiler 标签页
- 记录组件渲染时间和性能指标

### 3. 监听 React 事件

```javascript
// 在Console中执行以监听特定DOM元素
$0.addEventListener("click", (e) => console.log(e));
```

### 4. 检查 React Fiber 结构

```javascript
// 在Console中查看React内部Fiber节点
console.log($0._reactRootContainer._internalRoot.current);
```

## 热模块更新(HMR)

Vite 提供快速的 HMR 支持：

- 修改 `src/` 中的代码会自动刷新浏览器
- React 状态在 HMR 时被保留（通过 React Fast Refresh）
- 无需手动刷新页面

## 常见问题

### Q: 为什么我看不到 React DevTools?

A: 确保已安装浏览器扩展，然后刷新页面。可能需要允许扩展访问文件 URL。

### Q: 如何调试生产构建的问题?

A: 使用 `npm run build` 后运行 `npm run preview` 在本地预览生产构建。

### Q: 如何在 React 源码中修改和测试?

A:

1. 在 `node_modules/react` 中修改源码
2. 修改会立即在浏览器中生效（HMR）
3. 也可以创建 fork 的 React 版本并在 package.json 中指向它

## 进阶: 调试自定义 React 版本

如果你想使用修改过的 React 版本：

1. Clone React 仓库: `git clone https://github.com/facebook/react.git`
2. 在 vite.config.ts 中修改别名指向本地 React 构建
3. 在 React 项目中构建: `npm run build`
4. 在本项目中运行: `npm run dev`

## 相关资源

- [React 官方文档](https://react.dev)
- [React DevTools 文档](https://react-devtools.io)
- [Vite 文档](https://vite.dev)
- [React 源码仓库](https://github.com/facebook/react)

## 许可证

MIT
