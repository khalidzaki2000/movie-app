# Movie Test API

GraphQL API for the movie web app. Requires Node.js 24 and MongoDB 8 or Docker.

## Run locally

Start MongoDB on `localhost:27017`, then run:

```powershell
npm ci
npm run build
npm start
```

The GraphQL API is available at `http://localhost:3000/`. To use another MongoDB
URI or port, set `MONGO_URI` or `PORT` before starting the API.

For development with automatic restarts, use `npm run dev`.

## Run with Docker

From this directory, run:

```powershell
docker compose up --build
```

This starts the API and MongoDB. The API is available at
`http://localhost:3000/`.

## Tests

Run `npm test` to execute the API tests.