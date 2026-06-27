# Waveplate Lab

Unofficial Wuthering Waves strategy-site starter built with Astro.

## Local development

If Node.js and pnpm are installed normally:

```powershell
pnpm install
pnpm dev
```

Inside this Codex desktop environment, use the bundled runtime helper:

```powershell
powershell -ExecutionPolicy Bypass -File .\codex-pnpm.ps1 install
powershell -ExecutionPolicy Bypass -File .\codex-pnpm.ps1 dev
```

## Edit the site

- Shared language, navigation, SEO text, patch labels, redeem-code placeholders, and content queues: `src/data/i18n.ts`
- English character build source data: `src/data/characters.ts`
- Chinese character build copy: `src/data/localizedCharacters.ts`
- Global layout and SEO tags: `src/layouts/Layout.astro`
- Main styles: `src/styles/global.css`

## Languages

English pages live at the root:

```text
/
/characters/
/characters/jiyan/
```

Chinese pages live under `/zh/`:

```text
/zh/
/zh/characters/
/zh/characters/jiyan/
```

The header language switch maps each page to its counterpart, and the layout emits `hreflang` tags for `en`, `zh-Hans`, and `x-default`.

## Add a character page

Add a new object to `src/data/characters.ts`, then add the matching Chinese copy in `src/data/localizedCharacters.ts` using the same `slug`. Astro will automatically generate both:

```text
/characters/your-character-slug/
/zh/characters/your-character-slug/
```

Every build should be verified against the current live patch before publishing. Keep the `updated` date current and use `status: "Verified"` only after checking it in-game.

## Ads

Do not enable ads until the site has real original content, a contact page, a privacy policy, and stable traffic.

After approval, add this environment variable:

```text
PUBLIC_ADSENSE_CLIENT=ca-pub-your-id
```

Then replace the placeholder ad slot IDs in `src/components/AdSlot.astro` usages.

## Deploy

Good beginner options:

- Cloudflare Pages: fast static hosting, good free tier.
- Vercel: simple GitHub import and preview deployments.
- Netlify: easy static deployment and form handling.

Set `PUBLIC_SITE_URL` to your real domain before building so canonical URLs and the sitemap are correct.

```powershell
pnpm build
```
