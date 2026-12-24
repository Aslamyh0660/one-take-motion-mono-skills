#!/usr/bin/env bash
# Render quarter-size stills of a composition at given seconds, for checking: bash tools/stills.sh MyFilm 1.5 4 7.2 ...
COMP=$1; shift; mkdir -p /tmp/stills
for ts in "$@"; do fr=$(python3 -c "print(round($ts*30))"); npx remotion still "$COMP" /tmp/stills/s_$ts.png --frame=$fr --scale=0.25 >/dev/null 2>&1 || echo "fail $ts"; done
python3 tools/contact_sheet.py /tmp/stills /tmp/stills/sheet.jpg
