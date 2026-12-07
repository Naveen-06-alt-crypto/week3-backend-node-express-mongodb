# Week 3 – Backend (Node.js + Express + MongoDB)

This project covers the five practice tasks: user REST API, MongoDB connection with Mongoose, CRUD, JWT authentication and Postman testing.

## Requirements
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Postman

## Run locally
1. Extract this ZIP and open Command Prompt in this folder.
2. Run `npm install`.
3. Create a file named `.env` in the project root. Copy `.env.example` into it.
4. Replace `MONGODB_URI` with your MongoDB connection string and set a long random `JWT_SECRET`.
5. Run `npm start` (or `npm run dev`).
6. Visit `http://localhost:5000`.

## MongoDB Atlas
Create a free cluster, create a database user, allow your current IP in Network Access, then select Connect → Drivers and copy the Node.js connection string. Put it in `.env`. URL-encode special characters in the password if needed. Never upload `.env` or share your database password.

## API endpoints
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| GET | `/api/users` | List users | Bearer token |
| GET | `/api/users/:id` | Get one user | Bearer token |
| PUT | `/api/users/:id` | Update your own name/email | Bearer token |
| DELETE | `/api/users/:id` | Delete your own account | Bearer token |

Register JSON:
```json
{"name":"Test User","email":"test@example.com","password":"password123"}
```
Login JSON:
```json
{"email":"test@example.com","password":"password123"}
```
Use the returned token in Postman as `Authorization: Bearer YOUR_TOKEN`. The protected routes require a valid token. This educational starter allows each user to update or delete only their own account.

## Postman
Import `postman/Week3-User-Management-API.postman_collection.json` into Postman. Start the server, run Register, then copy the returned `token` and `user.id` into the collection variables `token` and `userId`. Test Login, Get all users, Get user by ID, Update own user, and Delete own user (run Delete last).

## GitHub
Create a public repository named `week3-backend-node-express-mongodb`. Upload the contents of this folder. Do not upload `node_modules` or `.env`; `.gitignore` excludes them.
