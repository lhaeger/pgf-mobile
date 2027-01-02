#!/bin/sh
# Combines src/mobile.css and src/mobile.js into one userscript.
set -eu
cd "$(dirname "$0")"
mkdir -p dist

python3 -I - <<'PY'
import json
import re
import sys
from pathlib import Path

HEADER = """// ==UserScript==
// @name         PGF mobile
// @namespace    https://github.com/lhaeger/pgf-mobile
// @description  Phone layout for paraglidingforum.com
// @version      0.7.1
// @license      MIT
// @homepageURL  https://github.com/lhaeger/pgf-mobile
// @supportURL   https://github.com/lhaeger/pgf-mobile/issues
// @updateURL    https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js
// @match        https://www.paraglidingforum.com/*
// @exclude      https://www.paraglidingforum.com/leonardo*
// @exclude      https://www.paraglidingforum.com/modules*
// @exclude      https://www.paraglidingforum.com/photos/*
// @exclude      https://www.paraglidingforum.com/pgtools/*
// @run-at       document-end
// @grant        none
// @noframes
// ==/UserScript==
"""
VERSION = re.search(r"@version\s+(\S+)", HEADER).group(1)
CSS = Path("src/mobile.css").read_text(encoding="utf-8")
PLACEHOLDERS = {"'__PGFM_CSS__'": CSS, "'__PGFM_VERSION__'": VERSION}

script = Path("src/mobile.js").read_text(encoding="utf-8")
for placeholder, value in PLACEHOLDERS.items():
    if script.count(placeholder) != 1:
        sys.exit(f"src/mobile.js must contain the placeholder {placeholder} exactly once")
    script = script.replace(placeholder, json.dumps(value))

target = Path("dist/pgf-mobile.user.js")
target.write_text(HEADER + script, encoding="utf-8")
print(f"{target}: {target.stat().st_size} bytes")
PY
