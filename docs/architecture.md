# Architecture

React client -> `/api` (same origin) -> Express: routes, middleware, controllers,
services, models -> MongoDB. A worker (Phase 6) runs scheduled checks.

- The server uses CommonJS so Jest runs without extra setup. The client uses ES modules.
- `app.js` builds the Express app; `server.js` starts it, so tests need no open port.
- `/api/health` is a liveness check only. It does not check the database.
