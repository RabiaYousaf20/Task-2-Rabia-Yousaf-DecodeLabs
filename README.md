# Backend API — Project 2 (DecodeLabs Industrial Training Kit)

A simple Express.js backend API that manages an in-memory list of users, built to satisfy the **Project 2: Backend API Development** requirements from the DecodeLabs training kit.

## Requirements Coverage

| Requirement (from training kit) | Status |
|---|---|
| Create API endpoints (GET / POST) | ✅ `GET /users`, `POST /users` |
| Handle user input and responses | ✅ JSON request bodies handled in the controller |
| Validate basic data | ✅ Middleware checks required fields and type |
| Backend development, server-side logic, API concepts | ✅ Layered structure: routes → middleware → controller → model |

## Fix Applied

The original submission had `routes/userRoutes.js` mistakenly saved inside `node_modules/routes/` instead of at the project root. Since `server.js` imports it with `require("./routes/userRoutes")`, the app **crashed immediately on startup** with `Cannot find module './routes/userRoutes'`. This has been corrected — the file now lives at the project root under `routes/`, where it belongs.

Two smaller fixes were also made:
- `server.js` used single quotes around a template string (`'...${PORT}'`), so the port number never actually printed. Changed to backticks.
- `package.json`'s `main` field pointed to a non-existent `index.js`; it now points to `server.js`, and an `npm start` script was added.

## Project Structure

```
Backend-Api/
├── controllers/
│   └── userController.js   # Business logic: get/add users
├── middleware/
│   └── validation.js        # Validates request body before creating a user
├── models/
│   └── userModel.js         # In-memory users array (acts as the "database")
├── routes/
│   └── userRoutes.js        # Maps HTTP methods to controller functions
├── server.js                 # App entry point, mounts routes, 404 handler
├── package.json
└── .gitignore
```

## Getting Started

```bash
npm install
npm start
```

The server runs at **http://localhost:3000**.

## API Reference

### `GET /`
Health check.
```json
{ "message": "Welcome to the Backened API project", "status": "Server Running Succesfully" }
```

### `GET /users`
Returns all users currently stored.
```json
{ "success": true, "users": [] }
```

### `POST /users`
Creates a new user. Requires `name`, `email`, and `age` (age must be a number).

**Request:**
```json
{ "name": "Rabia Yousaf", "email": "rabia@example.com", "age": 22 }
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User Added Successfully",
  "user": { "id": 1, "name": "Rabia Yousaf", "email": "rabia@example.com", "age": 22 }
}
```

**Validation error (400 Bad Request)** — missing field:
```json
{ "success": false, "message": "All fields are required" }
```

**Validation error (400 Bad Request)** — wrong type:
```json
{ "success": false, "message": "Age must be a number" }
```

### Unknown routes
Any unmatched route returns:
```json
{ "success": false, "message": "Route Not Found" }
```
with a `404` status.

## Verified Test Run

All endpoints below were executed against the running server to confirm the fix works end-to-end:

```
GET  /              -> 200 { message, status }
GET  /users         -> 200 { success: true, users: [] }
POST /users (valid) -> 201 { success: true, user: {...} }
POST /users (valid) -> 201 { success: true, user: {...} }
GET  /users         -> 200 { success: true, users: [ ...2 users ] }
POST /users (missing field) -> 400 { success: false, message: "All fields are required" }
POST /users (age as string) -> 400 { success: false, message: "Age must be a number" }
GET  /unknown-route -> 404 { success: false, message: "Route Not Found" }
```

## Notes / Possible Improvements

- Data is stored in memory (`models/userModel.js`), so it resets on every server restart — fine for this training milestone, but a real app would use a database.
- Could add `GET /users/:id`, `PUT /users/:id`, and `DELETE /users/:id` to cover full CRUD, and stricter email format validation, as natural next steps.
