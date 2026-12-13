# OpsDesk – Reliability-Aware Workforce Orchestration

## 1. Project Overview

OpsDesk is a MERN-stack workforce orchestration platform designed for 24×7 engineering operations.

Engineering teams often manage shift schedules, employee leave requests, and production incidents using disconnected tools. This can create service coverage gaps and delays in incident response.

OpsDesk brings these activities together in one platform, helping engineering teams manage workforce availability and operational incidents more effectively.

## 2. Problem Statement

In round-the-clock engineering environments, the absence of a centralized workforce management system can lead to:

- Unplanned service coverage gaps.
- Conflicts between leave requests and scheduled shifts.
- Delays in assigning incidents to available engineers.
- Poor visibility into operational activities.

OpsDesk addresses these challenges through centralized shift scheduling, leave management, and on-call incident assignment.

## 3. Key Features

### Authentication and Role Management
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access for Admin, Manager, and Engineer.
- Protected API routes.

### Service Management
- Create and view engineering services.
- Activate and deactivate services.
- Restrict service deletion when referenced by shifts or incidents.

### Shift Management
- Schedule engineers for specific services.
- Validate shift time ranges.
- Prevent overlapping shifts for the same engineer.
- Display scheduled shift information.

### Leave Management
- Engineers can submit leave requests.
- Managers and admins can review requests.
- Approve or reject leave requests.
- Check scheduled shift conflicts before approving leave.

### Incident Management
- Report incidents against engineering services.
- Support Low, Medium, High, and Critical severity levels.
- Automatically assign incidents to the engineer on duty.
- Update incident status through its lifecycle.

### Operations Dashboard
- Active service statistics.
- Scheduled shift statistics.
- Total and open incident counts.
- Incident status donut chart.
- Shift distribution chart.
- Incidents by service chart.

## 4. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| API Testing | Postman, Supertest |
| Automated Testing | Node.js Test Runner |
| Development Tools | VS Code, Git, GitHub, CodeZero |

## 5. System Architecture

```text
             React Frontend
                   |
                   | Axios API Requests
                   |
             Express Backend
                   |
          Authentication Middleware
                   |
          Controllers and Routes
                   |
               Mongoose
                   |
              MongoDB Atlas
```

## 6. Project Structure

```text
OpsDesk/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd OpsDesk
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Start the backend:

```bash
npm run dev
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL shown by Vite.

## 8. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | User login |
| GET | /api/health | API health check |
| GET | /api/services | View services |
| POST | /api/services | Create a service |
| GET | /api/shifts | View shifts |
| POST | /api/shifts | Schedule a shift |
| GET | /api/leave | View leave requests |
| POST | /api/leave | Submit leave |
| POST | /api/leave/:id/approve | Approve leave |
| POST | /api/leave/:id/reject | Reject leave |
| GET | /api/incidents | View incidents |
| POST | /api/incidents | Report an incident |
| PATCH | /api/incidents/:id/status | Update incident status |
| GET | /api/users/engineers | List active engineers |

Protected endpoints require a valid JWT token.

## 9. Testing

Run backend tests:

```bash
cd backend
npm test
```

The current test suite contains four passing isolated API behaviour tests covering:

- API health response.
- Missing login credentials.
- Invalid login credentials.
- Unauthorized access.

Build the frontend:

```bash
cd frontend
npm run build
```

Manual API testing is also performed using Postman.

## 10. CodeZero AI-Assisted Development Activities

CodeZero was used as a development assistant during selected stages of OpsDesk development. The generated work was reviewed and verified independently.

### Activity 1 – Project Structure Inspection

**AI assistance:** Used CodeZero to inspect the existing project structure and understand the organization of the application.

**Independent verification:** Reviewed the generated analysis against the actual frontend and backend folders.

**Outcome:** Improved understanding of the project organization and development structure.

### Activity 2 – Leave Management Module

**AI assistance:** Used CodeZero to generate the Leave Management module, including its model, controller, and routes.

**Independent verification:** Reviewed the implementation, checked the request and approval flow, and tested leave submission.

**Outcome:** Integrated a leave management feature with request validation and shift-conflict checks.

### AI Usage and Responsibility

CodeZero was used to assist selected development tasks. Architecture decisions, integration, debugging, testing, and verification were handled as part of the project development process.

## 11. Future Enhancements

- Automated incident escalation.
- Engineer shift swapping.
- Workload balancing and fairness analysis.
- Real-time incident notifications.
- Advanced operational analytics.
## Testing

OpsDesk includes an initial backend test suite using Node.js Test Runner and Supertest.

Currently covered:
- API health status
- Login input validation
- Invalid login credentials response
- Missing authentication header
- Invalid JWT token
- Valid JWT token
- Expired JWT token

Run tests from the backend directory:

```bash
npm test
```

**Latest test result:** 7 passed, 0 failed.

Note: These initial tests use a separate Express test application. Integration testing against the production routes and MongoDB is a future improvement.

## CodeZero Development Activities

CodeZero was used as a development assistant during the OpsDesk project.

1. **Project Structure Review:** Inspected the project structure and identified its main components.
2. **Leave Management Development:** Used CodeZero assistance to develop the Leave Management module, then independently reviewed and tested the implementation.
3. **Backend Test Review:** Asked CodeZero to review the backend test suite. It identified missing JWT, role-based authorization, shift scheduling, leave approval and incident assignment coverage. The findings were independently reviewed.

CodeZero was used as an assistant; implementation decisions and verification were performed independently.

## 12. Project Status

OpsDesk is a working MVP developed to demonstrate workforce scheduling, leave management, service coverage, and incident coordination for engineering operations.

---

**Developed as a MERN Stack Software Development Project.**