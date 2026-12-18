# ELEVATE SDE Task 3 – Certificate Issuing & Verification Platform

## Project Overview
This is a backend application for submitting, tracking, approving, rejecting, verifying, and revoking certificates.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Database
Local MongoDB Community Server.

Database name: `elevateCertificateDB`

## Installation

1. Clone this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file using `.env.example` as a reference.
5. Start the local MongoDB service.
6. Create the demo admin:

```bash
node scripts/createAdmin.js
```

7. Start the server:

```bash
npm run dev
```

Server URL: `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/applications` | Submit application |
| GET | `/api/applications/track/:applicationId` | Track application |
| GET | `/api/certificates/verify/:certificateId` | Verify certificate |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/applications` | List applications |
| PATCH | `/api/admin/applications/:applicationId/approve` | Approve application |
| PATCH | `/api/admin/applications/:applicationId/reject` | Reject application |
| GET | `/api/admin/certificates` | List certificates |
| GET | `/api/admin/certificates/:certificateId/revoke` | Revoke certificate |

## Authentication
Admin routes require a JWT Bearer Token.

## Important
This is a local demonstration project. It is not an official government certificate issuing system. Do not use demo credentials or secrets in production.