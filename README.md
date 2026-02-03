# Auth Project

A full-stack authentication application with login, registration, password reset, and Google OAuth integration.

## Project Structure

```
auth/
├── backend/          # Express.js API server
├── frontend/         # React + Vite frontend
└── README.md
```

## Backend

**Stack:** Node.js, Express, TypeScript, MongoDB, JWT

### Features
- User registration and login
- JWT-based authentication (access + refresh tokens)
- Refresh token cookies (httpOnly)
- Password reset via email
- Google OAuth integration
- Input validation with Zod
- Error handling middleware

### Setup

```bash
cd backend
npm install
npm run dev
```

**Environment Variables:**
- `PORT` - Server port
- `NODE_ENV` - Environment (development/production)
- `CLIENT_ORIGIN` - Frontend URL for CORS
- `MONGO_URI` - MongoDB connection string
- `ACCESS_TOKEN_SECRET` - JWT secret for access tokens
- `REFRESH_TOKEN_SECRET` - JWT secret for refresh tokens
- `SMTP_*` - Email configuration
- `GOOGLE_CLIENT_ID` - Google OAuth client ID

## Frontend

**Stack:** React, Vite, Redux Toolkit, TailwindCSS, Ant Design

### Features
- Login, Register, Forgot Password pages
- Protected routes
- Redux state management for auth
- Axios interceptors for token refresh
- Google OAuth login
- Auto-refresh on page load

### Setup

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password

## How It Works

1. User logs in → Backend issues access token + refresh token cookie
2. Frontend stores access token in Redux
3. On page refresh → authLoader calls `/refresh` endpoint
4. Backend validates refresh token from cookie → Returns new access token
5. Frontend restores session with new token

## Notes

- Refresh tokens stored in httpOnly cookies (CSRF protected)
- Access tokens stored in Redux (per session)
- CORS configured with credentials support
- Works in both normal and incognito modes
