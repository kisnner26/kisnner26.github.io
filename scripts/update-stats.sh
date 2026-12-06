#!/usr/bin/env bash
# genera data/stats.json con los pull requests públicos enviados a otros propietarios.
set -euo pipefail
cd "$(dirname "$0")/.."

LOGIN="${1:-kisnner26}"
OUT="data/stats.json"
TMP="$(mktemp)"
trap 'rm -f "$TMP" "$TMP.json"' EXIT
mkdir -p data

gh api graphql --paginate -f q="author:$LOGIN is:pr is:public -user:$LOGIN" -f query='
query($q:String!, $endCursor:String) {
  search(query:$q, type:ISSUE, first:100, after:$endCursor) {
    pageInfo { hasNextPage endCursor }
    nodes { ... on PullRequest {
      title number url state merged createdAt repository { name isPrivate owner { login } }
    } }
  }
}' > "$TMP"

jq -se --arg login "$LOGIN" --arg updated "$(TZ=America/Managua date +%F)" '
  if any(.[]; .errors != null or .data.search.nodes == null) then error("respuesta incompleta de github")
  else [ .[].data.search.nodes[] | select(.number != null and .repository.isPrivate == false) | {
    repo: .repository.name, owner: .repository.owner.login, title: .title, number: .number, url: .url,
    status: (if .merged then "merged" elif .state == "OPEN" then "open" else "closed" end), createdAt: .createdAt
  } ] end
  | unique_by(.url) | sort_by(.createdAt) | reverse as $items
  | { updated: $updated, login: $login,
      prs: { total: ($items | length),
             merged: ($items | map(select(.status == "merged")) | length),
             open: ($items | map(select(.status == "open")) | length),
             closed: ($items | map(select(.status == "closed")) | length),
             items: $items } }' "$TMP" > "$TMP.json"

if [ -f "$OUT" ] && [ "$(jq -S 'del(.updated)' "$OUT")" = "$(jq -S 'del(.updated)' "$TMP.json")" ]; then
  echo "sin cambios"
else
  mv "$TMP.json" "$OUT"
  echo "actualizado: $(jq -c '.prs | {total, merged, open, closed}' "$OUT")"
fi
