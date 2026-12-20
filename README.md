# CredVault – Certificate Issuing & Verification Platform

## 🌐 Live Demo

- **Frontend:** https://credvault-frontend.onrender.com
- **Backend:** https://credvault-backend-8yoy.onrender.com

## 📌 Project Overview

CredVault is a full-stack Certificate Issuing & Verification Platform developed as part of the ELEVATE SDE Internship – Task 4.

The platform allows citizens to submit certificate applications, track their application status, and verify issued certificates using a unique Certificate ID.

Administrators can securely manage applications, approve or reject requests, generate certificates, and revoke issued certificates.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Deployment
- Render
- MongoDB Atlas
- GitHub

## ✨ Features

### Citizen Features
- Submit certificate applications.
- Generate a unique Application ID.
- Track application status.
- Verify certificates using Certificate ID.

### Admin Features
- Secure admin login.
- View all applications.
- Approve or reject applications.
- Automatically generate certificates after approval.
- View issued certificates.
- Revoke certificates.

## 📂 Project Structure

```text
ELEVATE-SDE-Task-4/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createAdmin.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
│   ├── home.png
│   ├── request.png
│   ├── track.png
│   ├── verify.png
│   ├── admin-login.png
│   ├── admin-dashboard.png
│   └── certificates.png
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/akashkumar09052007-cmyk/ELEVATE-SDE-Task-4.git

cd ELEVATE-SDE-Task-4
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
```

Replace the placeholder values with your own configuration.

**Important:** Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

### 4. Create Admin Account

Run the following command from the backend directory:

```bash
node createAdmin.js
```

This script creates or updates the admin account using the environment variables.

### 5. Start Backend Server

```bash
npm run dev
```

Local backend URL:

http://localhost:5000

### 6. Start Frontend

Open `frontend/index.html` using VS Code Live Server.

Alternatively, access the deployed frontend using the Live Demo link above.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Submit application |
| GET | `/api/applications/track/:applicationId` | Track application |
| GET | `/api/certificates/verify/:certificateId` | Verify certificate |
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/applications` | View applications |
| PATCH | `/api/admin/applications/:applicationId/approve` | Approve application |
| PATCH | `/api/admin/applications/:applicationId/reject` | Reject application |
| GET | `/api/admin/certificates` | View certificates |
| GET | `/api/admin/certificates/:certificateId/revoke` | Revoke certificate |

Admin routes require JWT authentication.

## 🗄️ Database Collections

MongoDB contains the following collections:

- Applications
- Certificates
- Admins

## 📊 Application Status

- Pending
- Approved
- Rejected

## 📜 Certificate Status

- Valid
- Revoked

## 📸 Project Screenshots

Screenshots of the following modules can be added to the `screenshots/` folder:

1. Home Page
![Home Page](screenshots/home.png)
2. Application Request
![Application Request](screenshots/request.png)
3. Track Application
![Track Application](screenshots/track.png)
4. Certificate Verification
![Certificate Verification](screenshots/verify.png)
5. Admin Login
![Admin Login](screenshots/admin-login.png)
6. Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

7. Certificate Management
![Certificate Management](screenshots/certificates.png)

## 🎓 Project Details

- **Project Name:** CredVault
- **Internship:** ELEVATE SDE Internship
- **Task:** Task 4
- **Role:** SDE Intern – Full Stack Development
- **Project Type:** Full Stack Web Application

## 👨‍💻 Developer

Developed as part of the ELEVATE SDE Internship Program.
