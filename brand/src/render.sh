#!/usr/bin/env bash
# Renders PNG exports from the SVGs that build.mjs makes.
set -euo pipefail
cd "$(dirname "$0")/.."
r() { magick -background none -density "$3" "$1" -resize "$4" "$2"; }
mkdir -p png
r logo/avatar.svg png/avatar-1024.png 192 1024x1024
r logo/avatar.svg png/avatar-512.png 96 512x512
r logo/mark.svg png/mark-512.png 96 512x512
r logo/mark-sticker.svg png/mark-sticker-512.png 96 512x512
r logo/lockup-light.svg png/lockup-light.png 192 x400
r logo/lockup-dark.svg png/lockup-dark.png 192 x400
r social/social-preview.svg png/social-preview.png 96 1280x640
r banner/banner-dark.svg png/banner-dark.png 192 2560x800
r banner/banner-light.svg png/banner-light.png 192 2560x800
magick png/avatar-512.png -define icon:auto-resize=256,128,64,48,32,16 png/favicon.ico
