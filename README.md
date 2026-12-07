# Audio to Text — audiototext.codelove.in

Free audio & video to text with the time of every line. Tamil, Tanglish, English, Hindi and 20+ languages. Part of [CodeLove](https://codelove.in).

- **Free engine**: Whisper in the browser (transformers.js, WebGPU/WASM), `src/lib/engine/whisper*.ts`
- **Gemini engine**: the visitor's own free Gemini key (localStorage only), `src/lib/engine/gemini.ts`
- **Media**: browser decoder + self-hosted FFmpeg.wasm (`scripts/copy-assets.mjs` copies it into `public/ffmpeg/` at dev/build), `src/lib/engine/media.ts`
- **Tamil clean-up / Tanglish**: `src/lib/engine/indic-text.ts` (shared with Video Cut)
- **SEO pages**: `src/lib/landings.ts` (one folder per slug under `src/app/`), sitemap is built from the app folders

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to out/
pnpm icons        # regenerate favicon / icons / og-image (run on Windows: uses system fonts)
```

Deploy: push to `main` → GitHub Actions builds and publishes to GitHub Pages (custom domain audiototext.codelove.in), then pings IndexNow.
GA4: set `GA_ID` in `src/lib/site.ts`.
