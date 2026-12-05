# Solar Bypasser — UI only

Front-end only version of the Solar Bypasser site (Next.js 16, React 19, Tailwind v4).
All server code has been removed: no API routes, no resolvers, no mailer.

- `src/lib/bypass-client.ts` — placeholder `submitLink()` that returns a demo result. Wire it to your own service.
- Contact form opens the visitor's mail app via `mailto:`.
- `/docs` is a static page.

```bash
npm install
npm run dev
```
