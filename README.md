# Ahmed Samy, portfolio

A portfolio site with live demos of web projects.

Projects:

- Ahlan Telecom - telecom self-service portal with a live demo.
- MotoHub Egypt - Arabic RTL motorcycle showroom with a live demo.
- EstateOS - real estate management app; live demo coming soon.

Live site: https://ahmeddsamii21.github.io/

## Tech

React, Vite, plain CSS and HashRouter, so refreshing a route works on GitHub Pages. No backend and no extra runtime dependencies besides react-router-dom.

## Run locally

- `npm install`
- `npm run dev`
- `npm run build`

## Add a project

Edit `src/data/projects.js` and add an object with: `id` (URL-friendly key), `title`, `category`, `description`, `tech` (array of technologies), `liveUrl` (demo link, or `null` if not available), `repoUrl` (source code link) and an optional `note` shown when there is no demo.

## Deployment

A GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the site to GitHub Pages. In the repository settings, set Pages > Source to "GitHub Actions".

For a user site, the repository must be named exactly `AhmeddSamii21.github.io`. For any other repository name the URL is `https://ahmeddsamii21.github.io/<repo-name>/`; the app still works there because all asset paths in the build are relative.

Ahmed Samy
