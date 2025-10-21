# Carbon Tracker

This repository contains a minimal Carbon Tracker full-stack scaffold (backend + frontend).

## Backend (Express + MongoDB)

Location: `backend/`

### Environment
Copy `.env` and set values as needed:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/carbon-tracker
JWT_SECRET=your_jwt_secret_here
```

### Install & Run

Open a terminal in `backend/` and run:

```powershell
npm install
npm run dev # requires nodemon
# or
npm start
```

### Available endpoints (HTTP examples)

Base URL: http://localhost:5000/api

1) Register

- Route: POST /api/auth/register
- Body (JSON): { "name": "Alice", "email": "alice@example.com", "password": "secret" }

curl example:

```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"email\":\"alice@example.com\",\"password\":\"secret\"}"
```

Postman example (raw JSON body):

{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "secret"
}

Response: { "token": "<jwt>" }

2) Login

- Route: POST /api/auth/login
- Body (JSON): { "email": "alice@example.com", "password": "secret" }

curl example:

```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"alice@example.com\",\"password\":\"secret\"}"
```

Response: { "token": "<jwt>" }

3) Get current user

- Route: GET /api/auth/me
- Headers: Authorization: Bearer <token>

curl example:

```bash
curl http://localhost:5000/api/auth/me -H "Authorization: Bearer <token>"
```

Response: user object (no password)

4) Create Entry

- Route: POST /api/entries
- Headers: Authorization: Bearer <token>
- Body (JSON): { "activity": "Car ride", "carbon_kg": 12 }

curl example:

```bash
curl -X POST http://localhost:5000/api/entries -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d "{\"activity\":\"Car ride\",\"carbon_kg\":12}"
```

Response: created entry object

5) List Entries

- Route: GET /api/entries
- Headers: Authorization: Bearer <token>

curl example:

```bash
curl http://localhost:5000/api/entries -H "Authorization: Bearer <token>"
```

Response: array of entries for the authenticated user

---

If you want an automated smoke-test script (Node) that runs the above sequence (register -> login -> create -> list) I can add it under `backend/scripts/` and run it for you. Let me know and I will add it.
