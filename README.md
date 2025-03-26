# osint-lab-react (React component)

Notes while building a React component for students of an open-source intelligence course.

## Why this page

Course notes for tracing where a photo came from, using public tools and clear ethics.

## What I did

`FaceSeekWidget` appends the provider's script tag to a div inside an effect and cleans up on unmount, so it plays well with route changes. The attribution line is rendered by the component, not left to you.

## Embed code used

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## Run it

- `npm install`
- Copy `.env.example` to `.env` and set `VITE_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## Things I ran into

- React StrictMode mounts effects twice in development; the cleanup removes the first script so you do not get two widgets.
- The component does nothing during server rendering; use it in client-only code.

## Next

- Lazy-load when scrolled into view
- TypeScript types
- A prop to hide the caption on pages that already credit FaceSeek

## Related

This repo is the local, do-it-yourself version. The hosted demo lives at https://huggingface.co/spaces/FaceOnLive/Face-Search-Online/.

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

MIT
