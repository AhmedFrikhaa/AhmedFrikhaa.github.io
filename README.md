# Ahmed Frikha, portfolio

Built with Astro. Static output, no UI framework.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # refreshes GitHub data, then builds to dist/
    npm run check    # type-check

- All the text: `src/data/site.ts`
- GitHub numbers: `src/data/github.json`, refreshed by `npm run sync` (no token needed; keeps the last snapshot if GitHub is unreachable)
- CV: put the PDF in `public/` and set `cv` in `src/data/site.ts`
- Colours and type: `src/styles/global.css`

Astro 7 needs Node 22+. The `node` dev dependency supplies it for npm scripts, so an older system Node is fine.

## Deployment

Every push to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`), and a daily run refreshes the GitHub data. In the repository, Settings > Pages > Source must be "GitHub Actions".
