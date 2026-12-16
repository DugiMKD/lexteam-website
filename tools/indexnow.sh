#!/usr/bin/env bash
# Tell Bing (and other IndexNow engines; ChatGPT and Copilot search use Bing)
# that pages changed. Run after a publish:
#   tools/indexnow.sh https://lexteam.mk/blog/x.html https://lexteam.mk/en/blog/x.html
#   tools/indexnow.sh --all      (every URL in the live sitemap)
# The key file site/1428dc4a9e9638c4f98f19927bbaa37d.txt is public by design.
set -euo pipefail
KEY=1428dc4a9e9638c4f98f19927bbaa37d
if [ "${1:-}" = "--all" ]; then
  mapfile -t URLS < <(curl -s https://lexteam.mk/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//')
else
  URLS=("$@")
fi
[ ${#URLS[@]} -gt 0 ] || { echo "usage: $0 URL... | --all"; exit 1; }
BODY=$(python3 -c 'import json,sys;print(json.dumps({"host":"lexteam.mk","key":sys.argv[1],"keyLocation":"https://lexteam.mk/"+sys.argv[1]+".txt","urlList":sys.argv[2:]}))' "$KEY" "${URLS[@]}")
CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json; charset=utf-8' --data "$BODY")
echo "IndexNow: ${#URLS[@]} URLs, HTTP $CODE (200 or 202 = accepted)"
