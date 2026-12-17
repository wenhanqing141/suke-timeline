#!/bin/zsh
set -e
cd -- "${0:A:h}"
export PATH="$PATH:/usr/local/bin:/opt/homebrew/bin"

site='http://127.0.0.1:5173'
page='/#template-workbench-preview'
if /usr/bin/curl --noproxy '*' -fsS --max-time 3 "$site/src/templates/workbench/WorkbenchPreview.tsx" 2>/dev/null | /usr/bin/grep -q 'SuKeWorkbench'; then
  /usr/bin/open "$site$page"
  exit 0
fi

echo '正在启动速课工作台。使用期间请保留这个终端窗口，按 Control+C 可停止服务。'
exec node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173 --open "$page"
