# Tattoos Studio Website Template 🎨🔥

A modern, animated React website template for tattoo studios. Built with Vite + React + Tailwind CSS v3 + Framer Motion.

## Features

- **6 pages:** Home, About, Services, Portfolio, Contact, Virtual Try-On
- **Animations:** Scramble text effects, magnetic buttons, animated grid backgrounds
- **Fully responsive** — desktop & mobile
- **Virtual Try-On** — AI-powered tattoo preview using Replicate (nano-banana-2 model)

---

## 🧪 Virtual Try-On & Central API Gateway

The **Virtual Try-On** page lets customers upload a photo of their skin and a tattoo design. The AI composites them into a realistic preview.

### How API Keys Work

The API key is **NOT** embedded in this frontend. Instead, all try-on requests route through a **central Cloudflare Worker**:

```
Frontend (any site)
  ↓ VITE_GATEWAY_URL
Cloudflare Worker → holds REPLICATE_API_TOKEN securely
  ↓
Replicate API
```

### Setup

1. Deploy the Central API Gateway worker (see `central-api-gateway/`)
2. In your Cloudflare Pages site settings, add an environment variable:

```
VITE_GATEWAY_URL=https://tattoo-tryon-gateway.mohdzahidansari101.workers.dev/predictions
```

3. Your site's try-on page will now route through the gateway — no API key exposed in the frontend.

> **Already deployed:** The gateway is live at the URL above. Contact the admin to add your domain to the allowlist.

### Per-Site Access Control

Each site's domain must be:
- Added to the `ALLOWED_ORIGINS` env var on the Worker
- Seeded as `"active"` in the `site-access-control` KV store

To disable a site, set its KV entry to `"disabled"` — the gateway returns 403 instantly.

---

## Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Deployment

This template is designed to be deployed to Cloudflare Pages. Build command: `npm run build`, output dir: `dist/`.

---

## License

MIT
