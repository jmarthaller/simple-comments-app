# Comments App

A small comments app, listing comments from a SQLite database with support for adding, editing, and deleting comments.

## Tech Stack

- Backend: Node.js, Express, SQLite
- Frontend: React, Vite
- Tests: Vitest and Supertest

## Setup

Install backend dependencies:

```sh
cd server
npm install
```

Install frontend dependencies:

```sh
cd client
npm install
```

## Running Locally

Start the backend in one terminal:

```sh
cd server
npm start
```

Start the frontend in another terminal:

```sh
cd client
npm run dev
```

## Tests

Run the backend tests:

```sh
cd server
npm test
```

## API Endpoints

- `GET /api/comments` returns all comments.
- `POST /api/comments` creates an Admin comment from `{ "text": "..." }`.
- `PATCH /api/comments/:id` updates a comment's text.
- `DELETE /api/comments/:id` deletes a comment.

`database.js` owns the small SQLite setup and seed logic. `app.js` contains the Express routes. `App.jsx` contains the frontend state and direct API calls.
