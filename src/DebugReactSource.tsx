import { useState, useEffect, useRef } from 'react'
import './DebugReactSource.css'

/**
 * 调试React源码的示例组件
 * 这个组件演示了如何调试React的核心特性
 */
export function DebugReactSource() {
  const [count, setCount] = useState(0)
  const [debugInfo, setDebugInfo] = useState<string>('')
  const componentMountedRef = useRef(false)

  // 演示useEffect钩子
  useEffect(() => {
    if (!componentMountedRef.current) {
      componentMountedRef.current = true
      console.log('[React Debug] Component mounted')
      setDebugInfo('组件已挂载 - 在浏览器控制台中可以看到React内部调用栈')
    }

    return () => {
      console.log('[React Debug] Component will unmount')
    }
  }, [])

  // 演示副作用依赖
  useEffect(() => {
    console.log(`[React Debug] Count changed to: ${count}`)
    setDebugInfo(`当前计数: ${count} - 可在开发者工具的React DevTools中观察`)
  }, [count])

  const handleClick = () => {
    console.log('[React Debug] Attempting state update')
    setCount(c => {
      const newValue = c + 1
      console.log(`[React Debug] State update from ${c} to ${newValue}`)
      return newValue
    })
  }

  const handleMultipleStateUpdates = () => {
    console.log('[React Debug] Batching multiple state updates')
    setCount(c => c + 1)
    setCount(c => c + 1)
    // React会批量处理这两个更新
  }

  return (
    <div className="debug-container">
      <h2>React源码调试示例</h2>
      
      <section className="debug-section">
        <h3>调试信息</h3>
        <div className="info-box">
          <p>{debugInfo}</p>
        </div>
      </section>

      <section className="debug-section">
        <h3>计数器测试</h3>
        <div className="counter-box">
          <p>当前计数: <strong>{count}</strong></p>
          <button onClick={handleClick} className="btn">
            增加计数 (单次更新)
          </button>
          <button onClick={handleMultipleStateUpdates} className="btn">
            增加计数 (批量更新)
          </button>
        </div>
      </section>

      <section className="debug-section">
        <h3>调试建议</h3>
        <ul className="tips-list">
          <li>
            <strong>在浏览器开发者工具中打开React DevTools扩展</strong>
            <p>可以在Components标签页中查看React组件树和状态变化</p>
          </li>
          <li>
            <strong>检查Console标签页</strong>
            <p>查看自定义的调试日志信息</p>
          </li>
          <li>
            <strong>使用Sources标签页进行源码调试</strong>
            <p>可以在node_modules/react中设置断点进行单步调试</p>
          </li>
          <li>
            <strong>修改src目录下的代码会自动热更新</strong>
            <p>使用Vite的HMR功能快速看到更改效果</p>
          </li>
          <li>
            <strong>分析React批量更新机制</strong>
            <p>观察两个setState调用是否被批处理成一个渲染</p>
          </li>
        </ul>
      </section>

      <section className="debug-section">
        <h3>文件结构说明</h3>
        <pre className="code-block">{`
项目结构:
├── src/
│   ├── App.tsx              # 主应用组件
│   ├── DebugReactSource.tsx # 调试示例组件
│   ├── main.tsx             # 应用入口
│   └── index.css            # 全局样式
├── vite.config.ts           # Vite配置 (已配置source map)
├── tsconfig.json            # TypeScript配置
└── package.json             # 项目配置和依赖

调试工具:
1. Vite Dev Server - 提供HMR热更新
2. 浏览器开发者工具 - F12 打开
3. React DevTools - Chrome/Firefox 扩展
4. Source Map - 便于调试编译后代码
        `}</pre>
      </section>
    </div>
  )
}

export default DebugReactSource
