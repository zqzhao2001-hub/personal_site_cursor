#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "安装依赖..."
  npm install
fi

echo "构建生产版本..."
npm run build

echo "启动生产服务器 (http://localhost:4000)..."
npm run start
