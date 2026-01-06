@echo off
REM React源码调试项目启动脚本 (Windows)

echo.
echo 🚀 React源码调试项目
echo ====================
echo.

REM 检查Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 未检测到Node.js，请先安装Node.js
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js版本: %NODE_VERSION%
echo ✅ npm版本: %NPM_VERSION%
echo.

REM 检查依赖是否已安装
if not exist "node_modules" (
    echo 📦 安装项目依赖...
    call npm install
    echo.
)

REM 启动开发服务器
echo ⚡ 启动Vite开发服务器...
echo 📍 访问地址: http://localhost:5173
echo.
echo 调试提示:
echo   1. 按 F12 打开浏览器开发者工具
echo   2. 安装React DevTools浏览器扩展获得最佳调试体验
echo   3. 修改src/目录下的文件会自动热更新
echo.
echo 按 Ctrl+C 停止服务器
echo ====================
echo.

call npm run dev
pause
