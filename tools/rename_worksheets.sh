#!/usr/bin/env bash
# 드라이브에서 받은 원래 이름의 워크시트를 저장소(루트 또는 worksheets/)에 올린 뒤 실행하면
# 웹 앱이 찾는 정리된 이름(01단원_… 형식)으로 바꿔 줍니다.
cd "$(dirname "$0")/.." || exit 1
while IFS=$'\t' read -r from to; do
  for src in "$from" "worksheets/$from"; do
    [ -f "$src" ] && git mv -f "$src" "worksheets/$to" && echo "✔ $to"
  done
done < tools/worksheet_names.tsv
