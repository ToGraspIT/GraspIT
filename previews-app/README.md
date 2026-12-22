# ToGraspIT website

React + TypeScript + Vite, styled with Tailwind.

Run `npm ci` and `npm run dev` for development. Run `npm run build`, `npm run check:pages` and `npm run lint` for validation; `npm run preview` serves the static build.

See [the repository README](../README.md) for routes, prerendering, production domain configuration and outstanding launch content.

The personal project library is served at `/biblioteka/`, independently of client work at `/darbai/`. Curated descriptions and technology tags live in `src/site/personalProjects.ts`; filters and search live in `src/site/ProjectLibrary.tsx`. Descriptions were reviewed against the owner's GitHub repositories on 2026-10-23. Only verified public repositories receive code links. The page does not call authenticated GitHub APIs or include repository credentials.

## Project inquiries and decision content

`server/contact.ts` handles the inquiry endpoint; `api/contact.js` is the Vercel Node adapter and `worker.js` the Cloudflare one. The same handler runs under Vite dev and preview. Set server-only `CONTACT_FROM`, `CONTACT_TO`, and `SITE_URL`. Mail goes out only from the Cloudflare Worker, through its `EMAIL` binding (Cloudflare Email Sending, no API key); Vite and Vercel report the form as not connected. See `docs/PALEIDIMAS.md` for the remaining owner inputs. Without delivery configuration the UI offers an explicitly labelled local download and the endpoint refuses submission. Run `npm run test:contact` for integration tests using a mock provider (no real mail).

Client case studies are defined in `src/site/caseStudies.ts` and rendered by `CaseStudy.tsx`. `DecisionContent.tsx` contains concrete service scenarios, the interactive structure example, and package scope. The package finder passes non-personal selections through URL parameters into `ContactBrief`.

## Cloudflare

`wrangler.jsonc` and `worker.js` publish `dist` and the contact form as one Cloudflare Worker. `npm run deploy:cloudflare` builds with `SITE_URL=https://tograspit.lt`, checks the pages and deploys (sign in first with `npx wrangler login`). Set the receiving inbox once with `npx wrangler secret put CONTACT_TO`; it must be a verified destination address in Cloudflare. The form is protected by Cloudflare Turnstile: `TURNSTILE_SITEKEY` is public, `TURNSTILE_SECRET` is a Worker secret, and without both the form stays closed. To try it locally, run `npm run build:cloudflare` and `npx wrangler dev`.
