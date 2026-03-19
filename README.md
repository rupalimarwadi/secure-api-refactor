# Refactored Secure SQLite API

## Overview

This project refactors an insecure and poorly structured Express.js application into a secure, modular, and maintainable architecture.

---

## Issues in Original Code

SQL Injection vulnerability
Plain text password storage
No input validation
Monolithic structure (single file)
Poor error handling

---

## Improvements Made

## Security

Password hashing using bcrypt
SQL injection prevention using parameterized queries

## Architecture

MVC pattern (routes → controller → service)
Separation of concerns

## Validation

Input validation using express-validator

## Maintainability

Modular folder structure
Reusable service and utility layers

---

## Tech Stack

Node.js
Express.js
SQLite
bcrypt
express-validator

---

## Project Structure

```
project/
│── controllers/
│── routes/
│── services/
│── config/
│── middleware/
│── validators/
│── utils/
│── server.js
```

---

## Setup Instructions

## 1. Install dependencies

```
npm install
```

## 2. Run server

```
npm run dev
```

---

## API Endpoints

## Create User

```
POST /api/createUser
```

## Login

```
POST /api/login
```

## Get Users

```
GET /api/users
```

---

## Security Enhancements Explained

Replaced raw SQL queries with parameterized queries
Implemented password hashing using bcrypt
Added validation layer for request inputs
Prevented duplicate users with unique constraints

---

## Design Decisions

Used service layer for database operations
Controllers handle business logic
Routes handle request mapping
Middleware used for validation

---

## Future Improvements

Add JWT authentication
Add role-based access control
Add unit and integration tests