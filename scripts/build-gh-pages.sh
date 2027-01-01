#!/bin/bash
# Builds the GitHub Pages site into ./gh-pages-build.
# Demo pages load ../lib and ../src, so the site keeps the repo layout:
#   index.html, demo/, lib/, src/, dist/
set -euo pipefail

BUILD_DIR="./gh-pages-build"

if [ ! -f dist/jail.min.js ]; then
  echo "dist/jail.min.js is missing. Run 'grunt uglify' first." >&2
  exit 1
fi

echo "Building GitHub Pages into $BUILD_DIR..."
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR"

cp -r demo lib src dist "$BUILD_DIR/"
cp README.md MIT-LICENSE.txt "$BUILD_DIR/"

# Stop GitHub Pages from running the files through Jekyll
touch "$BUILD_DIR/.nojekyll"

cat > "$BUILD_DIR/index.html" << 'HTML'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JAIL - jQuery Asynchronous Image Loader</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 16px; line-height: 1.5; color: #222; background: #fff; }
        a { color: #0366d6; }
        code { background: #f3f3f3; padding: 2px 4px; }
    </style>
</head>
<body>
    <h1>JAIL - jQuery Asynchronous Image Loader</h1>
    <p>A jQuery plugin for lazy loading images with various triggers and effects.</p>
    <p>Download: <a href="dist/jail.min.js">jail.min.js</a> · Source: <a href="https://github.com/sebarmeli/JAIL">GitHub</a></p>

    <h2>Examples</h2>
    <ul>
        <li><a href="demo/example1_basicCall.html">Basic call</a></li>
        <li><a href="demo/example2_clickOnLink.html">Click on link</a></li>
        <li><a href="demo/example3_clickOnPlaceholder.html">Click on placeholder</a></li>
        <li><a href="demo/example4_mouseoverOnPlaceholder.html">Mouseover on placeholder</a></li>
        <li><a href="demo/example5_imagesDelayed.html">Images delayed</a></li>
        <li><a href="demo/example6_focusOnImage.html">Focus on image</a></li>
        <li><a href="demo/example7_basicCallWithOffset.html">Basic call with offset</a></li>
        <li><a href="demo/example8_callback.html">Callback</a></li>
        <li><a href="demo/example9_scrollingHorizontally.html">Scrolling horizontally</a></li>
        <li><a href="demo/example10_scrollingInContainer.html">Scrolling in container</a></li>
        <li><a href="demo/example11_imagesInIframe.html">Images in iframe</a></li>
        <li><a href="demo/example12_loadHiddenImages.html">Load hidden images</a></li>
        <li><a href="demo/example13_overflows.html">Overflows</a></li>
        <li><a href="demo/example14_AMD_basicCall.html">AMD basic call</a></li>
        <li><a href="demo/example15_AMD_clickOnLInk.html">AMD click on link</a></li>
    </ul>

    <h2>Documentation</h2>
    <p>See the <a href="https://github.com/sebarmeli/JAIL#readme">README on GitHub</a>.</p>
</body>
</html>
HTML

echo "Build complete: $BUILD_DIR/"
