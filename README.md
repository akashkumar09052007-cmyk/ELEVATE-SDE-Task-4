# CredVault – Certificate Issuing & Verification Platform

## Project Overview
CredVault is a full-stack certificate issuing and verification platform. Citizens can submit certificate applications, track their application status, and verify issued certificates. Admins can manage applications and certificates.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

### Citizen
- Submit certificate applications.
- Get a unique Application ID.
- Track application status.
- Verify certificates using Certificate ID.

### Admin
- Secure admin login.
- View all applications.
- Approve or reject applications.
- Generate certificates after approval.
- View issued certificates.
- Revoke certificates.

## Project Structure

```text
ELEVATE-SDE-Task-4/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
@'
# CredVault – Certificate Issuing & Verification Platform

## Project Overview
CredVault is a full-stack web application that allows citizens to apply for certificates, track application status, and verify issued certificates. Admins can manage applications and certificates through a secure admin panel.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features

### Citizen
- Submit certificate applications.
- Receive a unique Application ID.
- Track application status.
- Verify certificates using Certificate ID.

### Admin
- Admin login authentication.
- View all applications.
- Approve or reject applications.
- Generate Certificate ID after approval.
- View issued certificates.
- Revoke certificates.

## Project Structure

    ELEVATE-SDE-Task-4/
    ├── frontend/
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    ├── backend/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── scripts/
    │   ├── server.js
    │   ├── package.json
    │   └── package-lock.json
    ├── .gitignore
    └── README.md

## Installation and Setup

### 1. Clone Repository

    git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Install Backend Dependencies

    cd backend
    npm install

### 3. Configure Environment Variables

Create a .env file inside the backend folder.

    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/elevate_certificate
    JWT_SECRET=your_secret_key

### 4. Start Backend

    npm run dev

Backend URL: http://localhost:5000

### 5. Start Frontend

Open frontend/index.html using VS Code Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/applications | Submit application |
| GET | /api/applications/track/:applicationId | Track application |
| GET | /api/certificates/verify/:certificateId | Verify certificate |
| POST | /api/admin/login | Admin login |
| GET | /api/admin/applications | View applications |
| PATCH | /api/admin/applications/:applicationId/approve | Approve application |
| PATCH | /api/admin/applications/:applicationId/reject | Reject application |
| GET | /api/admin/certificates | View certificates |
| GET | /api/admin/certificates/:certificateId/revoke | Revoke certificate |

## Database Collections
- Applications
- Certificates
- Admins

## Application Status
- Pending
- Approved
- Rejected

## Certificate Status
- Valid
- Revoked

## Project Screenshots
## Project Screenshots

### 1. Home Page
![Home Page](./screenshots/home.png)

### 2. Application Request
![Application Request](./screenshots/request.png)

### 3. Track Application
![Track Application](./screenshots/track.png)

### 4. Certificate Verification
![Certificate Verification](./screenshots/verify.png)

### 5. Admin Login
![Admin Login](./screenshots/admin-login.png)

### 6. Admin Dashboard
![Admin Dashboard](./screenshots/admin-dashboard.png)

### 7. Certificate Management
![Certificate Management](./screenshots/certificates.png)

## Project Details
Full Stack Development Internship Project – ELEVATE SDE Task 4.
