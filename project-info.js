#!/usr/bin/env node

/**
 * React源码调试项目 - 项目信息脚本
 * 显示项目的配置和调试信息
 */

import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\n');
console.log('╔════════════════════════════════════════════════════════╗');
console.log('║     🚀 React源码调试项目 (Vite + React + TypeScript)    ║');
console.log('╚════════════════════════════════════════════════════════╝');
console.log('\n');

// 项目信息
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));

console.log('📦 项目信息:');
console.log(`   名称: ${packageJson.name}`);
console.log(`   版本: ${packageJson.version}`);
console.log(`   描述: 专门配置用于调试React源码的开发项目\n`);

console.log('🛠️  关键依赖:');
console.log(`   React: ${packageJson.dependencies.react}`);
console.log(`   React DOM: ${packageJson.dependencies['react-dom']}`);
console.log(`   Vite: ${packageJson.devDependencies.vite}\n`);

console.log('⚙️  快速命令:');
console.log('   npm run dev        - 启动开发服务器 (推荐)');
console.log('   npm run build      - 生产构建');
console.log('   npm run preview    - 预览生产构建');
console.log('   npm run lint       - 运行ESLint检查\n');

console.log('🔧 调试工具:');
console.log('   ✅ React DevTools (浏览器扩展)');
console.log('   ✅ VS Code集成调试 (F5启动)');
console.log('   ✅ 浏览器DevTools (F12打开)');
console.log('   ✅ Source Map支持 (完整调试)\n');

console.log('📁 项目结构:');
console.log('   src/');
console.log('   ├── App.tsx                    - 主应用');
console.log('   ├── DebugReactSource.tsx       - 调试示例 ⭐');
console.log('   ├── main.tsx                   - 入口');
console.log('   └── ...\n');

console.log('📚 文档:');
console.log('   README.md              - 完整文档');
console.log('   DEBUG_GUIDE.md         - 深入调试指南');
console.log('   QUICK_START.md         - 快速开始\n');

console.log('🚀 立即开始:');
console.log('   1. npm run dev');
console.log('   2. 打开 http://localhost:5173');
console.log('   3. 按 F12 打开开发者工具');
console.log('   4. 安装 React DevTools 扩展');
console.log('   5. 开始调试 React!\n');

console.log('💡 提示:');
console.log('   - 修改代码会自动热更新 (HMR)');
console.log('   - 完整的Source Map支持便于调试');
console.log('   - DebugReactSource.tsx演示React核心概念\n');

console.log('═════════════════════════════════════════════════════════\n');
