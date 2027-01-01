# 💜 Happy New Year 2027 — Interactive Digital Love Gift

An open-source, mobile-friendly **New Year 2027** interactive gift website inspired by the viral TikTok digital letter format — featuring a **purple floral & midnight-violet theme**, live fireworks, confetti, floating 3D balloons, and 4 interactive keepsake rooms.

## ✨ What's Inside

1. **Envelope Intro (`happy new year, love!`)** — 3D red envelope that flips open when tapped and starts background music.
2. **2027 Gift Hub (`WELCOMING 2027 WITH YOU`)** — Four interactive keepsakes:
   - **💌 My Letter** — 3-step envelope reveal: closed envelope → top flap opens with vintage burnt-edge parchment peeking out (`♡`) → unfolds into a full aged parchment handwritten letter.
   - **📸 Memories** — Starts with an auto-playing single-Polaroid slideshow (with pastel striped washi tape and a `Skip →` button), then reveals the full **10-Polaroid gallery wall** (`Our little memories`) with click-to-zoom lightbox.
   - **💐 Flower** — Custom watercolor **purple flower bouquet** wrapped in vintage newsprint & lavender ribbon, surrounded by 6 floating sweet note cards.
   - **🎵 Our Song** — Official *fallingforyou — The 1975* album cover art + interactive **Play / Pause** controls & seek bar + **Watch MV ↗** link + an auto-crossfading 10-photo slideshow underneath (`This one is for us. ♡`).

## 🛠️ How to Customize in 2 Minutes

1. **Edit your text, notes & song**: Open [`config.js`](./config.js) and update your letter paragraphs, flower notes, song title/artist, and MV link.
2. **Swap or reorder photos**:
   - Your 10 photos live in `photos/memory-1.jpg` … `photos/memory-10.jpg` and are configured in `config.js` under `memories.items` and `song.slideshowPhotos`.
3. **Full-length MP3 (optional)**:
   - An official clip (`audio/fallingforyou-preview.m4a`) is already included so **Play / Pause** works out of the box. To play the full 4-minute studio track locally, drop an MP3 at `audio/fallingforyou.mp3` and set `audioFile: "audio/fallingforyou.mp3"` in `config.js`.

## 🚀 Free Hosting (GitHub Pages / Vercel / Netlify)

- **GitHub Pages**: Push this folder to a GitHub repository → **Settings → Pages → Deploy from `main` branch** → share your `https://<username>.github.io/<repo>/` link with her!
- **Netlify Drop**: Drag and drop this entire folder onto `app.netlify.com/drop` for an instant shareable link in 10 seconds.
