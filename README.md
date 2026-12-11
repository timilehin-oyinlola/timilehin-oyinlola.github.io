# Timilehin Oyinlola: portfolio

React + Vite + Tailwind. Static site, no API keys needed.

## Edit content
Everything lives in `src/data/portfolioData.ts`. Search for `[PLACEHOLDER` to find what is still empty
(repo links, TryHackMe/X links, MuleNet status, `formEndpoint`).

## Run locally
    npm install
    npm run dev

## Contact form
Paste a Formspree or Web3Forms endpoint into `links.formEndpoint`. If empty, the form opens the visitor's email app.

## Deploy
Repo Settings > Pages > Source: GitHub Actions. Push to `main`; the workflow in `.github/workflows` builds and publishes.
Back up your current timilehin-oyinlola.github.io content before the first deploy: this replaces it.
