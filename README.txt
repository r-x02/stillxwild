# 🌿 StillWild

**Small wonders, found on the way.**

A nature and travel photography portfolio that looks like a gallery wall. Every photo was taken on a smartphone and hangs in its own frame. 📱🖼️

## ✨ What you get

- 🖼️ Framed photos hanging from nails, numbered from `#001`
- 🔍 Full-screen viewer with arrow keys and swipe
- ⚡ Frames load in small batches as you scroll
- 🎨 Deep slate walls with cream `#FFFFE3` text and `#6D8196` accents
- 🪶 Plain HTML, CSS and JavaScript, with no build step for the site

## 📁 Folder map

```
site/          → the website (this is what goes live)
  index.html
  style.css
  app.js
  photos.js    → the photo list
  _headers     → caching rules for Netlify
optimize.mjs   → makes smaller WebP copies of the photos
package.json
```

## 🚀 Run it

Open `site/index.html` in your browser. That's it.

## ⚡ Make the photos load faster

Needs Node 20 or newer.

```bash
npm install
npm run optimize
```

This saves WebP copies in `site/images` and points `photos.js` at them.

## 🌍 Deploy on Netlify

Drag the `site` folder onto [Netlify Drop](https://stillxwild.netlify.app/).

If you connect this repo to Netlify instead, set the publish directory to `site` and leave the build command empty. Run the optimizer first and commit `site/images`.

## 📸 Photos and copyright

All photographs © 2026 Rahul Kumar. All rights reserved. Please don't copy or reuse them without permission.
