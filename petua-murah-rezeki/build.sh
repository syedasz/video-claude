#!/bin/bash
# Gabung src/ menjadi page.html
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>'; cat src/engine.js src/ext.js src/ep10.js src/seek.js; echo '</script></body></html>'; } > page.html
