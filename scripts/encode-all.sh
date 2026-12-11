#!/usr/bin/env bash
# journey-scape: encode desktop + mobile (or a loop) variants of one clip IN PARALLEL.
#
#   ./encode-all.sh in.mp4 assets/01            -> assets/01.mp4 and assets/01-m.mp4
#   ./encode-all.sh in.mp4 assets/03 loop       -> assets/03-l.mp4 only
#
# Set JOURNEYSCAPE_DRAFT=1 for a fast, larger draft encode (veryfast preset).
# Leave it unset for the final export.
set -euo pipefail
export JOURNEYSCAPE_DRAFT="${JOURNEYSCAPE_DRAFT:-${BRANDSCAPE_DRAFT:-0}}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IN="${1:?usage: encode-all.sh <in> <out-base> [loop]}"
BASE="${2:?usage: encode-all.sh <in> <out-base> [loop]}"
if [ "${3:-}" = "loop" ]; then
  bash "$HERE/encode.sh" "$IN" "${BASE}-l.mp4" loop
else
  bash "$HERE/encode.sh" "$IN" "${BASE}.mp4" desktop &
  bash "$HERE/encode.sh" "$IN" "${BASE}-m.mp4" mobile &
  wait
fi
