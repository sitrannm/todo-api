# todo-api

A small JSON Todo API built with Express 5 (Node 18+, ES modules). Data is stored in memory and resets when the server restarts.

## Run

    npm install
    npm run dev

The server listens on `http://localhost:3000` (or `PORT`).

## Endpoints

| Method | Path | Description | Success |
|--------|------|-------------|---------|
| GET | / | API status | 200 |
| GET | /todos | List todos (`?done=true` or `?done=false` to filter) | 200 |
| GET | /todos/:id | Get one todo | 200 |
| POST | /todos | Create a todo | 201 |
| PATCH | /todos/:id | Update title or done | 200 |
| DELETE | /todos/:id | Delete a todo (needs `x-api-key: secret`) | 204 |

Errors are always JSON: `{ "error": "message" }`.
