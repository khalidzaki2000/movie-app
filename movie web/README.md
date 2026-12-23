# Movie Web

React front end for the Movie Test API. Requires Node.js 24.

## Run locally

Start the API and MongoDB first (see `../movie-app-backend/README.md`). Then, from
this directory, run:

```powershell
npm ci
npm start
```

Open `http://localhost:5173`. The app uses `http://localhost:3000/` for the
GraphQL API by default. To change it, set `VITE_GRAPHQL_URI` in a local `.env`
file.

## Build and tests

Run `npm run build` to create the production bundle, and `npm test` to run the
front-end smoke test.
