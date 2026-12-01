# CHATGPT 2.O starter project

- `frontend/index.html`: responsive chat website.
- `backend/src/index.js`: Cloudflare Worker API calling Workers AI.
- `backend/wrangler.toml`: Worker configuration.

## What works in this starter
Real text chat after deployment and API connection; new chat; chat context in the current browser session; file selection and removal UI.

## Not implemented yet
Selected files are NOT uploaded or analysed. Video/image generation, image/video understanding, web search, login, synced memory, and YouTube analytics are future separate features. Do not advertise these as working.

## Backend setup
1. Create/sign in to Cloudflare.
2. Create a Worker named `chatgpt-2o-api`.
3. Deploy `backend/src/index.js` as the Worker code.
4. Add a Workers AI binding named `AI` in Worker settings. `wrangler.toml` shows the binding for CLI deployment.
5. Add a Worker environment variable `ALLOWED_ORIGIN` set to your GitHub Pages origin, e.g. `https://YOUR-USERNAME.github.io` (origin only; no repository path).
6. Deploy and copy the Worker URL.

## Connect frontend
1. Open `frontend/index.html`.
2. Replace `PASTE_YOUR_WORKER_URL_HERE` with your deployed Worker URL.
3. Put this file in the root of your GitHub Pages repository as `index.html`, then publish.

## Free usage and security
Cloudflare Workers AI currently documents a free daily allocation, but it is limited and can change. It is not unlimited. Check https://developers.cloudflare.com/workers-ai/platform/pricing/ before use. Never put API tokens or secrets in the frontend. A public endpoint can still be abused; configure origin restrictions and add rate limiting before sharing widely. YouTube integration should use official OAuth, never collect Google passwords.
