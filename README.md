# Neuronode

Neuronode is an interactive data-structures and algorithms tutor designed to make common coding patterns easier to understand and practise.

## Current experience

- Plain-language lessons for supported problems
- Guided practice and coding exercises
- JavaScript, Python and Java editor support
- Tests and progress views
- Account-based protected learning routes

The current learning set focuses primarily on array and hashing problems.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Stack

React, Vite, CodeMirror, Firebase, Framer Motion and Tailwind CSS.

## Project status

Neuronode is under active development. The available lessons and automated feedback cover only the problems currently implemented in the repository.

## Deployment

The app is one origin: the built frontend plus the `/api` routes. Because the
frontend calls relative paths such as `/api/problems`, there is no cross-origin
request and no CORS step to configure, as long as both are served from the same
host.

`backend/main.js` exports the Express app and only opens a port when it is run
directly, so the same file works three ways:

- **Local and Docker.** `npm start` runs it directly and it listens on `PORT`,
  defaulting to 5000.
- **Vercel.** `vercel.json` builds the frontend to `frontend/dist` and routes
  `/api/*` to `api/index.js`, which requires the app. Serverless functions are
  not idle-stopped, so there is no cold host to wake.
- **Netlify.** `netlify.toml` and `netlify/functions/api.js` do the same through
  `serverless-http`.

### Environment variables

| name | needed for |
|---|---|
| `ANTHROPIC_API_KEY` | `/api/optimal`, `/api/run-tests` and `/api/analyze` |
| `VITE_FIREBASE_*` | frontend auth, see `frontend/.env.example` |

`/api/problems`, `/api/problems/:id` and `/api/hint` need no key. If the site
loads but the AI-assisted routes fail, check `ANTHROPIC_API_KEY` on the host
before anything else.
