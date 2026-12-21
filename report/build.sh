#!/usr/bin/env bash
#
# build.sh — fills the report's page with one run's answers.
#
# Why: the page is fixed and the answers change with every run, so the page
#   reads them from data blocks instead of a model writing a new page each
#   time. Every "<" in the data is written as <, which JSON reads as "<"
#   and the page turns back in Markdown, so nothing in an answer can end or
#   unsettle the block it sits in. Plain bash, sed and cat keep it working on
#   Linux, macOS and Git Bash on Windows with nothing else installed.
# Use: bash report/build.sh runs/<run name> writes runs/<run name>/report.html
#   from report/template.html, the run's run.json, profile.md and answers, and
#   every point file in audit/points, then prints the report's path.

set -eu

here=$(cd "$(dirname "$0")" && pwd)
root=$(dirname "$here")
run=${1:?Give the run folder, such as: bash report/build.sh runs/2026-12-21-ds-136eba8}
run=${run%/}

if [ ! -d "$run" ]; then
  echo "There is no run folder at $run." >&2
  exit 1
fi

template="$here/template.html"
out="$run/report.html"

block() {
  printf '<script type="%s"%s>' "$1" "$2"
  sed 's/</\\u003c/g' "$3"
  printf '</script>\n'
}

# The page's name: the system's name from the profile's first heading.
name=""
if [ -f "$run/profile.md" ]; then
  name=$(sed -n '1{s/^#[[:space:]]*//;s/^System profile:[[:space:]]*//;s/[|&\\]//g;p;}' "$run/profile.md")
fi

{
  if [ -n "$name" ]; then
    sed -n '1,/<!-- DATA -->/p' "$template" | sed "s|<title>Design system audit</title>|<title>$name design system audit</title>|"
  else
    sed -n '1,/<!-- DATA -->/p' "$template"
  fi
  if [ -f "$run/run.json" ]; then block application/json ' id="run"' "$run/run.json"; fi
  if [ -f "$run/profile.md" ]; then block text/markdown ' id="profile"' "$run/profile.md"; fi
  for f in "$root"/audit/points/*.md; do
    if [ -f "$f" ]; then block text/markdown ' class="point"' "$f"; fi
  done
  for f in "$run"/answers/*.json; do
    if [ -f "$f" ]; then block application/json ' class="answer"' "$f"; fi
  done
  sed '1,/<!-- DATA -->/d' "$template"
} > "$out"

printf '%s\n' "$out"
