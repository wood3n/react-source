import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // 配置别名以支持调试React源码
    alias: {
      'react': path.resolve(__dirname, './node_modules/react'),
      'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
    },
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
  server: {
    // HMR配置用于热模块更新
    hmr: true,
    // 开发服务器端口
    port: 5173,
    open: true,
  },
  build: {
    // 生成source map便于调试
    sourcemap: true,
    minify: false,
  },
  // 优化构建性能
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
})
