# Backend API Documentation

## Base URL

All endpoints are prefixed with `/api` (configured via the `VITE_APP_API_BASE_URL` environment variable).

## Authentication

All endpoints **except** `POST /auth/signin` require a JWT Bearer token:

```
Authorization: Bearer <accessToken>
```

Return `401` on a missing or expired token — the frontend will automatically clear the session.

---

## Entities

### User

```ts
{
  id: string              // UUID
  fullName: string
  username: string        // used for login
  password: string        // store hashed (bcrypt)
  telegramUsername: string  // used by the Telegram bot to identify the person
  isAdmin: boolean        // grants bot admin privileges
}
```

### UploadedFile

```ts
{
  id: string        // UUID
  filename: string  // original file name
  url: string       // publicly accessible URL to the stored file
  size: number      // file size in bytes
  mimetype: string  // e.g. "image/png", "application/pdf"
  createdAt: string // ISO 8601 date
}
```

---

## Endpoints

### Auth

#### `POST /api/auth/signin`

Login with username and password.

**Request body:**
```json
{
  "username": "johndoe",
  "password": "secret"
}
```

**Response `200`:**
```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "user": {
    "id": "uuid",
    "fullName": "John Doe",
    "username": "johndoe",
    "telegramUsername": "johndoe",
    "isAdmin": true
  }
}
```

---

#### `GET /api/auth/logout`

Invalidates the current token. Requires auth header.

**Response `200`:** empty body

---

### User Management

#### `GET /api/user`

Returns all users.

**Response `200`:**
```json
[
  {
    "id": "uuid",
    "fullName": "John Doe",
    "username": "johndoe",
    "telegramUsername": "johndoe",
    "isAdmin": true
  }
]
```

---

#### `POST /api/user`

Creates a new user.

**Request body:**
```json
{
  "fullName": "John Doe",
  "username": "johndoe",
  "password": "plaintext",
  "telegramUsername": "johndoe",
  "isAdmin": false
}
```

**Response `201`:**
```json
{
  "id": "uuid",
  "fullName": "John Doe",
  "username": "johndoe",
  "telegramUsername": "johndoe",
  "isAdmin": false
}
```

---

#### `PUT /api/user/:id/admin`

Toggles admin status for a user.

**Request body:**
```json
{ "isAdmin": true }
```

**Response `200`:** updated user object (same shape as above)

---

### File Upload

#### `POST /api/file/upload`

Uploads one or multiple files. Requires `multipart/form-data`.

**Form field:** `files` — append the same key for each file

**Response `201`:**
```json
[
  {
    "id": "uuid",
    "filename": "report.pdf",
    "url": "https://your-storage.com/files/report.pdf",
    "size": 204800,
    "mimetype": "application/pdf",
    "createdAt": "2026-03-14T10:00:00.000Z"
  }
]
```

---

## Error Format

All error responses must follow this shape:

```json
{ "message": "Description of what went wrong" }
```

| Status | When |
|--------|------|
| `400`  | Validation failed |
| `401`  | Missing or expired token |
| `403`  | Authenticated but not authorized |
| `404`  | Resource not found |
| `500`  | Unexpected server error |
