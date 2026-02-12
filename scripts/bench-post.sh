#!/bin/bash

ADAPTERS=("with-hono-node-server" "with-remix" "with-srvx" "with-whatwg-node")

for adapter in "${ADAPTERS[@]}"; do
  echo "=== Benchmarking: $adapter ==="

  # サーバーをバックグラウンドで起動
  node "src/${adapter}.ts" &
  PID=$!

  # サーバー起動を待機
  sleep 1

  # ベンチマーク実行
  bombardier -m POST -H "Content-Type: application/json" -b '{"name":"Hono"}' http://localhost:3000/hello

  # サーバー終了
  kill $PID

  echo ""
done
