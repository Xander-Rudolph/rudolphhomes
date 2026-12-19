#!/usr/bin/env bash
# Show the website, with drafts, at http://localhost:1313 (this computer only). Stop with Ctrl+C.
cd "$(dirname "$0")" && exec docker run --rm -it --init -u "$(id -u):$(id -g)" -e HUGO_CACHEDIR=/tmp/hugo -v "$PWD:/project" -p 127.0.0.1:1313:1313 \
  ghcr.io/gohugoio/hugo:v0.169.0 server --buildDrafts --bind 0.0.0.0 --baseURL http://localhost:1313/ --poll 700ms
