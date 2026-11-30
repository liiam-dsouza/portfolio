# liamdsouza.com

Personal site for Liam D'Souza. Full spec: `BRIEF.md` (MUST items are non-negotiable).

- **Stack:** React 19, Vite 8, TS strict, Tailwind v4 (tokens in `src/styles/globals.css`), shadcn/ui (radius 0), `motion/react`, React Router 6 + `vite-react-ssg` (every route prerendered), MDX, zod.
- **Commands:** `pnpm dev` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build` · `pnpm e2e`.
- **Content lives in `/data`.** Adding or editing content must never require touching `src/`. Schemas: `data/schema.ts`; barrel: `data/index.ts` (validates at build).
- **Never add trackers** or third-party scripts.
- **Keep radius 0.** 2px strong borders, hard offset shadows, no gradients, accent used sparingly.
- Light and dark are both first-class. Dark accent is `#7070FF`, and text on accent fills uses `--on-accent`.
- `TODO(Liam)` marks values only Liam can supply. Never invent them.
- Never ship `assets/logo-write-source-4k.mp4` or `assets/reference/` (`scripts/check-dist.mjs` enforces it).
