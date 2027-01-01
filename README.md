# erebus-api

REST API of the Erebus ecosystem: Node.js, TypeScript 7, Express 5, InversifyJS, Knex with SQLite and Vitest.

## Requirements

- Node.js 26 or later, with npm

## Setup

```sh
npm install
```

The API listens on port 3000. To use another port, copy `.env.example` to `.env` and change `PORT`. `.env` is read by `npm start` and `npm run dev`.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Compiles and starts the API with nodemon, restarting on changes in `src/` |
| `npm run build` | Type checks source and tests, then compiles `src/` into `dist/` |
| `npm start` | Runs the compiled API (build first) |
| `npm run lint` | Oxlint with type-aware rules; warnings fail |
| `npm test` | Runs the Vitest suite once |
| `npm run test:watch` | Runs Vitest in watch mode |

## Health Check

With the API running:

```sh
curl http://localhost:3000/api/health
```

```json
{ "message": "System is up and running smoothly; grab a mug, the coffee is hot." }
```

It tells that the API process is serving requests. It does not check the database or the engine.

## API documentation

| URL | Content |
|---|---|
| http://localhost:3000/api/docs | Swagger UI, where every endpoint can be read and tried |
| http://localhost:3000/api/docs/openapi.json | OpenAPI 3.1 description |

Both are public. The version shown is the one of `package.json`.

Every new or changed public endpoint must be documented in the same change:

1. Describe its path and schemas in a module of `src/docs/paths/` and merge them in `src/docs/openapi.ts`.
2. Mount its router in `src/routes/index.ts`, without a path: the router declares the full path.

`npm test` fails when the routes and the documentation disagree.

## Source layout

MVC with Clean Architecture, wired with InversifyJS (ADR-006 in `erebus-project`).

```
src/
├── server.ts        composition root
├── app.ts           Express application
├── config/          environment configuration
├── container/       InversifyJS bindings
├── routes/          route definitions
├── controllers/     HTTP boundary
├── services/        application logic
├── repositories/    catalog data access (empty for now)
├── database/        Knex factory
├── dtos/            response shapes
└── docs/            OpenAPI description
tests/
├── unit/            mirrors src/, *.test.ts
└── integration/     two components at a time, *.spec.ts
```

Relative imports use the `.js` extension.

## License

GPL-2.0-only; see `LICENSE`. Daemon System open content is covered by `DaemonLicense-en.md` / `DaemonLicense-pt.md`.
