# Auth SaaS Backend

A secure authentication backend built with Node.js, Express.js, MongoDB, Mongoose, JWT, and bcrypt.  
This project includes user signup, signin, JWT-based authentication, protected routes, and a `/me` route for fetching the logged-in user.

## Features

- User signup with password hashing
- User signin with JWT token generation
- Protected routes using authentication middleware
- Get logged-in user with `/me`
- Password hidden by default using Mongoose `select: false`
- Environment variable configuration
- Consistent success and error responses
- Tested with Thunder Client/Postman

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- Thunder Client / Postman

## Project Structure

```text
backend/
│
├── config/
│   ├── db.js
│   └── env.js
│
├── controllers/
│   └── auth.controller.js
│
├── middleware/
│   └── auth.middleware.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   └── auth.routes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js