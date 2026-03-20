# PERN Stack Authentication System

A professional, full-featured authentication system built with PostgreSQL, Express, React, and Node.js.

## 🚀 Features
- **Postgres Database**: Persistent user storage.
- **JWT & Cookies**: Secure stateful authentication.
- **Professional UI**: Minimalist, high-quality Vanilla CSS design.
- **Protected Routes**: Client-side access control.

## 🛠️ Setup Instructions

### 1. Database
Create a database named `mern_auth_db` and a table for users:
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Config
1. Go to the `server/` directory.
2. Create a `.env` file (copy from `.env.example`).
3. Update your credentials.
4. Run `npm install` and `npm run server`.

### 3. Frontend Config
1. Go to the `client/` directory.
2. Run `npm install` and `npm run dev`.

## 📦 Security note
The `.env` files are excluded from Git via `.gitignore`. Never upload real credentials to GitHub.
