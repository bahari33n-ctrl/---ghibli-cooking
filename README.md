# Ghibli-Style Cooking Video (Remotion, HD)

Video 32 detik, 1920x1080 (Full HD), 30 fps, H.264 — 8 scene ilustrasi ala-Ghibli
bertema masak (dapur, potong sayur, tumis, adonan, penyajian, "Selamat makan!"),
dengan efek Ken Burns, crossfade, judul pembuka, dan caption Bahasa Indonesia.

Hasil render: `out/video.mp4` (sekitar 14 MB).

## Struktur

- `src/CookingVideo.tsx` — komposisi utama: daftar scene, caption, animasi zoom/fade.
- `src/Root.tsx` — registrasi komposisi `CookingVideo` (1920x1080 @ 30fps, 960 frame).
- `public/assets/scene1..8.jpg` — aset gambar hasil generate AI (style ala-Ghibli, scene orisinal).

## Cara render ulang

```bash
npm install
npm run render        # hasil ke out/video.mp4
# atau preview interaktif:
npm start
```

Catatan environment sandbox: render butuh library sistem untuk headless Chrome
(`libnspr4`, `libnss3`) dan font; jalankan dengan:

```bash
LD_LIBRARY_PATH=/tmp/chromelibs/usr/lib/x86_64-linux-gnu \
FONTCONFIG_FILE=/tmp/fontenv/fonts.conf \
npx remotion render CookingVideo out/video.mp4 --codec h264 --crf 18
```

## Video 3D (dengan motion)

`CookingVideo3D` — scene dapur 3D (CSS 3D / perspektif) dengan gerakan nyata:
kamera orbit, sendok pengaduk berputar, uap naik, tutup panci terangkat, 8 caption.
Render: `dist/video3d.mp4` — 24 detik, 1920x1080, 30 fps, H.264.

```bash
npx remotion render CookingVideo3D out/video3d.mp4 --codec h264 --crf 18
```
