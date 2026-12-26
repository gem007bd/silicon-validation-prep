#!/bin/sh
# Turn topics/*.md into topics/*.html. Needs pandoc.
set -e
cd "$(dirname "$0")"
for f in topics/*.md; do
  title=$(sed -n '1s/^# //p' "$f")
  pandoc "$f" -f gfm -t html5 --no-highlight --wrap=preserve \
    --template=guide-template.html --metadata pagetitle="$title" |
  sed -E -e 's/href="(T[0-9]{2}-[a-z0-9-]+)\.md/href="\1.html/g' \
    -e 's/href="\.\.\/README\.md#the-21-jobs"/href="..\/index.html#jobs"/g' \
    -e 's/<table>/<div class="scroll"><table>/' \
    -e 's/<\/table>/<\/table><\/div>/' > "${f%.md}.html"
done
