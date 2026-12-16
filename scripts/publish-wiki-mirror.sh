#!/usr/bin/env bash
set -euo pipefail
target="${1:?target required}"
url="${2:?url required}"
source="${3:?artifact required}"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
git clone --depth 1 "$url" "$temp/repo"
branch=$(git -C "$temp/repo" symbolic-ref --short HEAD)
test -n "$branch"
test -z "$(git -C "$temp/repo" status --porcelain)"
node scripts/apply-wiki-mirror.mjs "$source" "$temp/repo"
git -C "$temp/repo" config user.name 'github-actions[bot]'
git -C "$temp/repo" config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git -C "$temp/repo" add -A
# Markdown hard breaks use two trailing spaces; retain them, still reject conflict markers.
git -C "$temp/repo" -c core.whitespace=-blank-at-eol diff --cached --check
if git -C "$temp/repo" diff --cached --quiet; then
  echo "$target: unchanged"
else
  git -C "$temp/repo" commit -m "docs: verified mirror of ${GITHUB_SHA:-local}"
  # Normal non-force push rejects concurrent remote edits.
  git -C "$temp/repo" push origin "HEAD:refs/heads/$branch"
fi
local_head=$(git -C "$temp/repo" rev-parse HEAD)
remote_head=$(git -C "$temp/repo" ls-remote origin "refs/heads/$branch" | cut -f1)
test "$local_head" = "$remote_head"
echo "$target: verified remote HEAD $remote_head"
if [[ -n "${GITHUB_STEP_SUMMARY:-}" ]]; then
  printf -- '- %s: verified remote HEAD `%s`\n' "$target" "$remote_head" >> "$GITHUB_STEP_SUMMARY"
fi
