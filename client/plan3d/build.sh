#!/bin/sh
# builds the 3D trainer into the training link. Shader notes are stripped: nothing we serve carries builder comments.
O=${1:-../public/plan/t/k3/k3.js}
${ESBUILD:-npx esbuild} k3.js --bundle --minify --legal-comments=none --outfile="$O" --format=iife --log-level=warning && perl -i -ne 'print unless m{^\s*//}' "$O" && perl -0pi -e 's{/\*(?!\*/).*?\*/}{}gs' "$O"
