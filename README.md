# onelink

A minimal, fast link-in-bio page built with Astro and Tailwind CSS. Deploys to Cloudflare Workers.

## Features

- Dark/light theme with system preference detection and View Transitions
- Staggered animations on page load (respects `prefers-reduced-motion`)
- Bio supports markdown
- Links configurable via JSON
- Static site — fast and cheap to host

## Setup

```bash
pnpm install
pnpm dev
```

Open http://localhost:4321

## Customization

### Your info and links

Edit `src/data/links.json`:

```json
{
  "name": "Your Name",
  "avatar": "/avatar.webp",
  "sections": [
    {
      "title": "Connect",
      "links": [
        { "label": "GitHub", "url": "https://github.com/you", "icon": "github" }
      ]
    }
  ]
}
```

### Your bio

Edit `src/content/bio/index.md` — supports full markdown including links.

### Available icons

`github`, `x`, `linkedin`, `globe`, `file-text`, `mail`, `link`

Add more in `src/components/Icons.astro`.

### Colors

Edit the theme variables in `src/styles/global.css`:

```css
@theme {
  --color-accent: #f97316;
  --color-bg-light: #fafaf9;
  --color-bg-dark: #0c0a09;
  /* ... */
}
```

## Deploy to Cloudflare

1. Install wrangler: `pnpm add -g wrangler`
2. Login: `wrangler login`
3. Deploy: `pnpm deploy`

## Commands

| Command        | Action                              |
| :------------- | :---------------------------------- |
| `pnpm dev`     | Start dev server at localhost:4321  |
| `pnpm build`   | Build to `./dist/`                  |
| `pnpm preview` | Preview build locally               |
| `pnpm deploy`  | Build and deploy to Cloudflare      |

## Analytics

To enable Cloudflare Web Analytics, uncomment and add your token in `src/layouts/Layout.astro`:

```html
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```
