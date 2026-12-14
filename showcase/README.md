# Hero Cinematic Loop

A 16:9 cinematic loop of the Zabiullah Azami portfolio hero. The interface is frozen in its final, fully typed state — only the background moves: fine drifting particles, soft light orbs, and slow light rays.

## Files

| File | Specs |
| --- | --- |
| `hero-cinematic-1080p.mp4` | 1920×1080 · 30 fps · 12 s seamless loop · H.264 High · silent |
| `hero-cinematic-4k.mp4` | 3840×2160 · 30 fps · 12 s seamless loop · H.264 High · silent |
| `hero-cinematic-poster.jpg` | 1920×1080 still from 0:03 |

The loop is seamless: the last frame flows into the first with no cut.

## Use

```html
<video
  src="/showcase/hero-cinematic-1080p.mp4"
  poster="/showcase/hero-cinematic-poster.jpg"
  autoplay
  muted
  loop
  playsinline
></video>
```

Use the 1080p file for the web and the 4K file for presentation or export. Both are silent, so autoplay is supported in modern browsers.
