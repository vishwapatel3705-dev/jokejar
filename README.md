# Joke Jar API

A simple fun full-stack app built with Node.js, React, and MongoDB.

## What it does

- Stores jokes in MongoDB
- Lists, searches, likes, and deletes jokes
- Pulls a random joke from the database
- Uses response compression on the Node API

## Run it

1. Copy `.env.example` to `.env`.
2. Make sure MongoDB is running locally, or paste your MongoDB Atlas connection string into `MONGODB_URI`.
3. Install dependencies:

```bash
npm install
```

4. Start the app:

```bash
npm run dev
```

React runs at `http://localhost:5173`.
The API runs at `http://localhost:5000`.

## Backend MVC Structure

```text
server/
  index.js
  src/
    app.js
    config/database.js
    controllers/
    data/
    middleware/
    models/
    routes/
    utils/
```

Routes are kept separately in `server/src/routes`.
Controller logic is kept in `server/src/controllers`.
MongoDB schemas are kept in `server/src/models`.

## API Routes

- `GET /api/health`
- `GET /api/jokes`
- `GET /api/jokes?search=react`
- `GET /api/jokes/random`
- `POST /api/jokes`
- `PATCH /api/jokes/:id/like`
- `DELETE /api/jokes/:id`
