# OpsDesk – Reliability-Aware Workforce Orchestration

A MERN-stack platform for managing engineering workforce availability, service coverage, leave requests, and production incidents in 24×7 engineering environments.

---

## 1. Project Overview

OpsDesk is a workforce orchestration platform designed to help engineering teams coordinate their daily operations through a centralized system.

Engineering teams working around the clock often manage employee schedules, leave requests, service availability, and production incidents using separate tools. This can result in scheduling conflicts, service coverage gaps, and delays in incident response.

OpsDesk brings these essential activities together by connecting workforce scheduling with service management and incident coordination.

The platform provides role-based access for Administrators, Managers, and Engineers, allowing each user to perform operations according to their responsibilities.

## 2. Problem Statement

In 24×7 engineering environments, managing workforce availability and operational incidents without a centralized system can lead to:

- Unplanned service coverage gaps.
- Conflicts between employee leave and scheduled shifts.
- Delays in assigning incidents to available engineers.
- Limited visibility into service availability and operational activities.
- Difficulty coordinating engineering workforce responsibilities.

OpsDesk addresses these challenges through centralized service management, shift scheduling, leave approval workflows, and on-call incident assignment.

## 3. Key Features

### 3.1 Authentication and Role Management

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access for Admin, Manager, and Engineer.
- Protected API routes.
- Active user verification.

### 3.2 Service Management

- Create and view engineering services.
- Activate and deactivate services.
- Manage services such as Payment Gateway, Authentication Service, and Notification Service.
- Prevent deletion of services referenced by existing shifts or incidents.

### 3.3 Shift Management

- Schedule engineers for specific services.
- Assign engineers to service-specific shifts.
- Validate shift start and end times.
- Prevent overlapping shifts for the same engineer.
- Display scheduled shift information.
- Maintain workforce availability information for incident assignment.

### 3.4 Leave Management

**Engineer functionality:**
- Submit leave requests.
- Provide leave details.
- View submitted leave requests and their status.

**Admin and Manager functionality:**
- View engineers' leave requests.
- Review pending requests.
- Approve or reject leave requests.
- Check scheduled shift conflicts before approving leave.
- Record approval or rejection information.

### 3.5 Incident Management

- Report incidents against engineering services.
- Record incident title and description.
- Support Low, Medium, High, and Critical severity levels.
- Automatically assign incidents to an on-duty engineer for the selected service.
- Update incident status through its lifecycle.
- Restrict incident-closing operations based on user roles.

### 3.6 Operations Dashboard

The dashboard provides an overview of engineering operations through:

- Active service statistics.
- Scheduled shift statistics.
- Total and open incident counts.
- Incident status donut chart.
- Shift distribution chart.
- Incidents by service chart.

These visual summaries help administrators understand the current operational workload.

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

OpsDesk follows a client-server architecture.

```text
             React Frontend
                   |
                   | Axios API Requests
                   |
             Express Backend
                   |
          Authentication Middleware
                   |
        Authorization and Validation
                   |
          Controllers and Routes
                   |
                Mongoose
                   |
              MongoDB Atlas
```

**Architecture flow:**

1. Users interact with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Authentication middleware verifies JWT tokens.
4. Authorization middleware checks user roles.
5. Controllers process requests and interact with MongoDB through Mongoose.
6. Responses are returned to the frontend.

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
├── screenshots/
│
├── .gitignore
└── README.md
```

## 7. Application Screenshots

OpsDesk provides separate role-based workflows for administrators and engineers.

### 7.1 Login Page

Provides a login interface for registered users. After successful authentication, users can access application features according to their assigned roles.

![Login Page](screenshots/06-login.png)

### 7.2 Admin Dashboard

Displays an overview of engineering operations using summary cards and visual charts. Administrators can monitor services, scheduled shifts, and incident statistics.

![Admin Dashboard](screenshots/01-dashboard.png)

### 7.3 Service Management

Allows administrators to create and manage engineering services. Services represent the operational areas supported by the engineering team.

![Service Management](screenshots/02-services.png)

### 7.4 Shift Management

Allows administrators to assign engineers to specific services and schedule their working hours. Shift information helps maintain service coverage and supports on-call incident assignment.

![Shift Management](screenshots/03-shifts.png)

### 7.5 Engineer Leave Requests

Shows the engineer-side leave management interface. Engineers can submit leave requests and view the status of their applications.

![Engineer Leave Requests](screenshots/05-leave-requests.png)

### 7.6 Admin Leave Approvals

Shows the administrator-side leave management interface. Administrators can review pending engineer requests and approve or reject them while considering scheduled shift conflicts.

![Admin Leave Approvals](screenshots/07-admin-leave-approvals.png)

### 7.7 Incident Management

Allows engineers to report incidents against engineering services, specify severity, and track incident information. The system supports automatic assignment to an available on-duty engineer.

![Incident Management](screenshots/04-incidents.png)

## 8. Installation and Setup

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account.
- Git.
- Code editor such as Visual Studio Code.

### Step 1: Clone the Repository

```bash
git clone https://github.com/sivaranjani630/OpsDesk.git
cd OpsDesk
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

The backend runs on port 5000 when configured with the default settings.

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite, usually:

```text
http://localhost:5173
```

**Note:** Keep the backend and frontend running in separate terminals. Never commit your actual `.env` file or database credentials.

## 9. API Endpoints

The backend provides REST API endpoints for authentication, services, shifts, leave management, incidents, and users.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/health` | API health check |
| GET | `/api/services` | View services |
| POST | `/api/services` | Create a service |
| GET | `/api/shifts` | View shifts |
| POST | `/api/shifts` | Schedule a shift |
| GET | `/api/leave` | View leave requests |
| POST | `/api/leave` | Submit a leave request |
| POST | `/api/leave/:id/approve` | Approve a leave request |
| POST | `/api/leave/:id/reject` | Reject a leave request |
| GET | `/api/incidents` | View incidents |
| POST | `/api/incidents` | Report an incident |
| PATCH | `/api/incidents/:id/status` | Update incident status |
| GET | `/api/users/engineers` | List active engineers |

Protected endpoints require valid authentication and appropriate role permissions.

## 10. Testing and Validation

OpsDesk includes an initial backend API behaviour test suite using Node.js Test Runner and Supertest.

### Test Coverage

The current test suite contains seven tests covering:

1. API health response.
2. Login with missing credentials.
3. Login with invalid credentials.
4. Accessing a protected route without authentication.
5. Accessing a protected route with an invalid JWT.
6. Accessing a protected route with a valid JWT.
7. Accessing a protected route with an expired JWT.

### Run Backend Tests

From the backend directory:

```bash
npm test
```

**Latest recorded test result:**

```text
Tests: 7
Passed: 7
Failed: 0
```

### Frontend Build Verification

From the frontend directory:

```bash
npm run build
```

The frontend production build was successfully verified during development.

### Manual API Testing

Postman was used for manual API testing of backend endpoints and application workflows.

**Testing limitation:** The seven automated tests currently use a separate Express test application. They verify selected API behaviours but are not full integration tests against the production routes and MongoDB database. Production-route integration testing is a potential future improvement.

## 11. CodeZero – AI-Assisted Development Activities

CodeZero was used as a development assistant during selected stages of OpsDesk development. Its assistance was reviewed against the actual project, and implementation and testing decisions were independently checked.

### Activity 1 – Project Structure Inspection

**AI assistance:** Used CodeZero to inspect the existing OpsDesk project structure and understand the organization of frontend and backend components.

**Independent verification:** Reviewed the analysis against the actual project folders and source files.

**Outcome:** Improved understanding of the application structure and its main components.

### Activity 2 – Leave Management Module

**AI assistance:** Used CodeZero to assist with development work on the Leave Management module.

**Independent verification:** Reviewed the leave request and approval workflow, examined the implementation, and checked the module behaviour.

**Outcome:** Developed the leave management workflow for engineer requests and administrator or manager review.

### Activity 3 – Backend Test Review

**AI assistance:** Asked CodeZero to review the backend API test suite and identify missing test coverage.

**AI findings:** CodeZero identified additional areas that could benefit from testing, including JWT authentication, role-based authorization, shift scheduling, leave approval, and incident assignment.

**Independent verification:** Reviewed the findings against the actual test file and application implementation.

**Outcome:** Identified testing gaps and possible improvements for future test coverage.

### Responsible AI Usage

CodeZero was used as a development assistant rather than as a replacement for independent development work. Generated suggestions and review findings were checked against the project before being considered.

## 12. Future Enhancements

Potential improvements for future versions include:

- Automated incident escalation based on severity and response time.
- Engineer shift swapping.
- Workload balancing and fairness analysis.
- Real-time incident notifications.
- Advanced operational analytics.
- Expanded automated integration and role-based authorization tests.

## 13. Project Status

OpsDesk is a working MVP demonstrating workforce scheduling, service management, leave workflows, and incident coordination for engineering operations.

The project demonstrates practical implementation of full-stack development concepts, REST API design, authentication, role-based access control, database integration, validation, and testing.

---

**Developed as a MERN Stack Software Development Project.**