#!/usr/bin/env bash
# Restart the production server on :3000 (local helper for screenshots and checks).
pkill -f "next-server" 2>/dev/null; pkill -f "next start" 2>/dev/null; sleep 1
nohup npx next start -p 3000 > "${SERVER_LOG:-/tmp/skb-server.log}" 2>&1 &
for i in $(seq 1 30); do curl -s -o /dev/null localhost:3000/ && exit 0; sleep 0.5; done
echo "server did not start"; exit 1
