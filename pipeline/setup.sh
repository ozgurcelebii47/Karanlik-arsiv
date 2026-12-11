#!/bin/sh
# One-time setup in a fresh session. Run from anywhere.
set -e
mkdir -p /home/claude/ext && cd /home/claude/ext
[ -d lemo-opuscar ] || git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar.git
cd lemo-opuscar && npm ci --silent || npm install --silent
node node_modules/playwright-core/cli.js install chromium-headless-shell >/dev/null 2>&1 || export PLAYWRIGHT_CHROME=/usr/bin/google-chrome
pip install -q --break-system-packages faster-whisper soundfile numpy pillow fonttools
which ffmpeg >/dev/null || (apt-get install -y ffmpeg >/dev/null)
pip install -q --break-system-packages piper-tts
mkdir -p /home/claude/ext/piper && cd /home/claude/ext/piper && for f in onnx onnx.json; do [ -s tr.$f ] || curl -sSfL -o tr.$f https://huggingface.co/rhasspy/piper-voices/resolve/main/tr/tr_TR/dfki/medium/tr_TR-dfki-medium.$f; done
echo setup-ok
