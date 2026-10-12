#!/usr/bin/env bash
# Write the git-ignored env files from 1Password.
#
# Every env file has a committed template next to it that holds op:// references.
# The template name is the target name plus `.template`:
#   .env.template       -> .env
#   .env.local.template -> .env.local
# See README.md, section "Secrets", for the vault layout.
set -euo pipefail
cd "$(dirname "$0")/.."

ACCOUNT=panic-savic.1password.com

templates=$(find . -path '*/node_modules' -prune -o -path ./.git -prune -o -type f -name '.env*.template' -print)
if [ -z "$templates" ]; then
  echo "[env] no .env*.template files found" >&2
  exit 1
fi

for template in $templates; do
  target="${template%.template}"
  # op inject prints the path of each file it writes.
  op inject -f --account "$ACCOUNT" -i "$template" -o "$target"
done
