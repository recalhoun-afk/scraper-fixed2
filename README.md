# Southeast RE News – Full Fixed Bundle (Scrape, No Filter, Styled)

This is a complete, ready-to-deploy Next.js app that scrapes your specified section pages and aggregates them by state/city with a polished UI.

## ✅ Included fixes
- Cheerio typings updated: using `AnyNode` (no Element export issue).
- Tailwind config cleaned (no `line-clamp` plugin warning).
- Dependencies aligned with Next 14.2.32.

## 🚀 Quick start
```bash
npm i
npm run dev
```
Open http://localhost:3000

## 🏗️ Deploy
- Push this repo to GitHub and import into Vercel → Deploy.
- Connect your GoDaddy domain in Vercel (A/CNAME records).

## ⚙️ Configure sources
Edit `lib/sources.ts`. For each `scrape` source, tweak the `selectors` if the site HTML changes.

## ⚠️ Notes
- Respects robots.txt and skips disallowed paths.
- Only headlines + short snippets are shown; all links go to original publishers.
