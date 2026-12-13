# Incident Tracker
A small MERN app for teams to report service incidents and track them to resolution.

## Features
- Register and log in (bcrypt password hashing, JWT sessions)
- Create, edit and delete incidents (only the creator can delete)
- Status workflow: Open, In Progress, Resolved, with invalid moves rejected
- Filter by status and severity, with status counts
- Validation and consistent JSON error messages

## Technologies
MongoDB, Mongoose, Express 5, React 18, Vite, Node.js 20.6+, node:test, Supertest

## Architecture
React (client) calls the Express REST API (server), which uses Mongoose to access MongoDB.
`routes/` handles requests, `models/` holds schemas and rules, `middleware/` handles auth and errors.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Get a token |
| GET, POST | /api/incidents | List or create |
| PATCH, DELETE | /api/incidents/:id | Update or delete |

## Setup and run
    cd server && npm install && cp .env.example .env   # then edit .env
    npm run dev
    # second terminal
    cd client && npm install && npm run dev

Open http://localhost:5173. Run tests with `cd server && npm test` (the first run downloads a MongoDB binary).

## Screenshots
TODO: add screenshots.

## AI development experience
TODO: describe 3-5 real Code0 activities.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|

Also disclose any other AI tools used to write the code.

## Known limitations
- Token is stored in localStorage, which is exposed if the app has an XSS flaw
- No login rate limiting or pagination
- All registered users see and can edit all incidents; no roles
- Assignee is free text, not linked to a user
- No automated frontend tests
