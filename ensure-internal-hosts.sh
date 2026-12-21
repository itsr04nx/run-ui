#!/usr/bin/env bash
# Ensure the internal ingress hostnames resolve even if cloud-init rewrites
# /etc/hosts on boot (Oracle Cloud sets manage_etc_hosts: localhost).
#
# Idempotent: any old copy of the managed line is removed before appending,
# so repeated runs can never accumulate duplicate entries.
set -euo pipefail

ENTRY='127.0.0.1 internal internal.rohan.run.place goto goto.rohan.run.place'
MARKER='# Internal service ingress (docs API, goto hub)'

tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT

# Drop every previous managed entry (marker + line), keep everything else.
grep -v -E '^# Internal service ingress \(docs API, goto hub\)$' /etc/hosts \
  | grep -v -E '^[[:space:]]*127\.0\.0\.1[[:space:]].*[[:space:]]internal\.rohan\.run\.place([[:space:]]|$)' \
  > "$tmp" || true

printf '%s\n%s\n' "$MARKER" "$ENTRY" >> "$tmp"
cat "$tmp" > /etc/hosts
