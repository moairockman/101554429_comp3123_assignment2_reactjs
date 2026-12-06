
# EmployeeHub - Full Stack MERN Application

## Student Information

- Name: Isaac Natera
- Student ID: 101554429
- Course: COMP3123 - Full Stack Development I
- Assignment: Assignment 2 - ReactJS

## Project Overview

EmployeeHub is a secure full stack employee management application built using the MERN stack. It allows registered users to create, view, update, delete and search their own employee records.

Users can also upload and replace employee profile pictures. Authentication and employee ownership are enforced by the backend to prevent unauthorized access.

## Technologies Used

### Frontend

- ReactJS
- Vite
- React Router DOM
- Axios
- Bootstrap
- Bootstrap Icons
- Context API
- LocalStorage

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Helmet
- Express Rate Limit
- Express Validator
- Multer
- Sharp
- CORS
- Winston
- Morgan
- dotenv

### Deployment

- Docker
- Docker Compose
- Mongo Express
- Git and GitHub

## Application Architecture

Browser / React Frontend
|
| Axios HTTP Requests + JWT
v
Node.js / Express REST API
|
| Authentication, Validation and Authorization
v
Mongoose / MongoDB

The React frontend communicates with the backend through REST API requests using Axios. The frontend never connects directly to MongoDB.

The backend handles authentication, employee ownership, validation, file uploads and database operations.

## Project Structure

    101554429_comp3123_assignment2_reactjs/
    ├── backend/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── validators/
    │   ├── utils/
    │   ├── uploads/
    │   ├── logs/
    │   ├── app.js
    │   ├── server.js
    │   ├── Dockerfile
    │   └── .env.example
    ├── frontend/
    │   ├── src/
    │   │   ├── api/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   └── utils/
    │   ├── Dockerfile
    │   └── .env.example
    ├── docker-compose.yml
    ├── .env.example
    ├── .gitignore
    └── README.md

## Installation and Setup

### Prerequisites

- Docker Desktop
- Git
- Node.js and npm for local development
- Postman for API testing

### Clone the Repository

    git clone https://github.com/moairockman/101554429_comp3123_assignment2_reactjs.git

    cd 101554429_comp3123_assignment2_reactjs

### Configure Environment Variables

For Windows PowerShell:

    Copy-Item .env.example .env
    Copy-Item backend/.env.example backend/.env
    Copy-Item frontend/.env.example frontend/.env

Generate a secure JWT secret:

    node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

Update backend/.env with the generated JWT secret.

Configure a private username and password in the root .env file for Mongo Express.

Never commit actual .env files or secrets to GitHub.

### Run the Application

Start Docker Desktop and run:

    docker compose up --build

To run the containers in the background:

    docker compose up -d --build

Check container status:

    docker compose ps

### Application URLs

| Service | URL |
|---|---|
| React Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| Health Check | http://localhost:5000/health |
| Mongo Express | http://localhost:8081 |

### Stop the Application

    docker compose down

MongoDB data, uploaded pictures and application logs are stored in persistent Docker volumes.

Avoid using docker compose down -v unless you intentionally want to delete the stored data.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend port, set to 5000 |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Private secret used to sign JWTs |
| JWT_EXPIRES_IN | Token expiration period, set to 1h |
| CORS_ORIGIN | Allowed frontend origin |
| NODE_ENV | Application environment |

Example non-secret configuration:

    PORT=5000
    MONGODB_URI=mongodb://mongo:27017/comp3123_assignment2
    JWT_SECRET=REPLACE_WITH_SECURE_RANDOM_SECRET
    JWT_EXPIRES_IN=1h
    CORS_ORIGIN=http://localhost:3000
    NODE_ENV=development

### Frontend

    VITE_API_URL=http://localhost:5000

The frontend environment variable contains only the public backend URL. No database credentials or JWT secrets are stored in the frontend.

### Root Environment Variables

| Variable | Description |
|---|---|
| MONGO_EXPRESS_USERNAME | Mongo Express login username |
| MONGO_EXPRESS_PASSWORD | Mongo Express login password |

## REST API Endpoints

### User Endpoints

| Method | Endpoint | Success Status |
|---|---|---|
| POST | /api/v1/user/signup | 201 |
| POST | /api/v1/user/login | 200 |

Signup registers a new user with a username, email and password.

Login supports either username and password or email and password. Successful authentication returns a JWT.

### Employee Endpoints

All employee endpoints require JWT authentication.

| Method | Endpoint | Success Status |
|---|---|---|
| GET | /api/v1/emp/employees | 200 |
| POST | /api/v1/emp/employees | 201 |
| GET | /api/v1/emp/employees/:eid | 200 |
| PUT | /api/v1/emp/employees/:eid | 200 |
| DELETE | /api/v1/emp/employees?eid=xxx | 204 |
| GET | /api/v1/emp/employees/search | 200 |

### Employee Search

Example:

    GET /api/v1/emp/employees/search?department=Engineering&position=Developer

Search supports department, position or both.

Search is case-insensitive and supports partial matching. When both parameters are provided, both conditions must match.

Search input is validated and escaped before being used in regular expressions.

Only employees belonging to the authenticated user are returned. An empty array is returned when no employees match.

### Profile Picture Upload

The POST and PUT employee endpoints support multipart/form-data.

The image field is named:

    profile_picture

Supported image formats:

- JPEG
- PNG
- WebP

The maximum upload size is 2 MB.

Uploaded files receive safe, unique filenames. Images are processed by the backend and stored in the uploads directory rather than storing raw image bytes in MongoDB.

The database stores the image path in the profile_picture field.

The frontend displays uploaded pictures and provides a placeholder when no picture is available.

## Authentication and Authorization

Passwords are hashed using bcryptjs before being stored in MongoDB.

After successful login, the backend generates a JWT. The frontend stores the token in localStorage and manages authentication state using the Context API.

An Axios request interceptor attaches the token to protected requests:

    Authorization: Bearer <token>

Protected React routes redirect unauthenticated users to the login page.

If a protected API request returns HTTP 401, the frontend clears the session and redirects to login.

Logout removes the token and user information from localStorage.

### Employee Ownership

Each employee contains an owner field referencing the user who created the employee.

The backend obtains the authenticated user's identity from the JWT rather than trusting a user ID supplied by the frontend.

Employee queries include the authenticated owner's ID.

This prevents users from viewing, updating, searching or deleting employees belonging to other users.

Unauthorized access to another user's employee returns 404 to avoid revealing whether the employee exists.

### JWT Storage Trade-Off

LocalStorage allows sessions to survive page refreshes but can be accessed by JavaScript.

This creates a potential risk if the application is vulnerable to cross-site scripting. HTTP-only cookies could be considered for a future production implementation.

## Security Features

- Password hashing with bcryptjs
- JWT authentication
- Server-side employee ownership enforcement
- Protected frontend routes
- Helmet security headers
- Rate limiting for authentication and API requests
- Frontend and backend input validation
- Restricted CORS configuration
- Regular expression escaping for search
- Image file type and size restrictions
- Safe and unique uploaded filenames
- Environment variables for private configuration
- Centralized JSON error handling
- Application logging without passwords or full JWTs

Uploaded profile pictures are served through the backend's static uploads route. Employee records and modifications remain protected by authentication and ownership checks.

## Frontend Routes

| Route | Access | Purpose |
|---|---|---|
| /login | Public | User login |
| /signup | Public | User registration |
| /employees | Protected | Employee dashboard and search |
| /employees/add | Protected | Add employee |
| /employees/:id | Protected | Employee details |
| /employees/:id/edit | Protected | Update employee |
| Unknown route | Public | Not Found page |

## Frontend Features

- Responsive Bootstrap interface
- Controlled login and signup forms
- Employee management dashboard
- Employee and department counters
- Employee creation, viewing, editing and deletion
- Delete confirmation
- Backend-powered search
- Profile picture preview and upload
- Profile picture placeholders
- Canadian dollar salary formatting
- User-friendly date formatting
- Loading and empty states
- Error and success messages
- Session persistence and logout

API requests are separated into reusable modules inside src/api.

A shared Axios instance uses the backend URL from the frontend environment variables.

## Error Handling

| Status | Meaning |
|---|---|
| 400 | Invalid input or upload |
| 401 | Invalid credentials or authentication |
| 403 | Forbidden access |
| 404 | Resource not found |
| 409 | Duplicate record |
| 429 | Too many requests |
| 500 | Internal server error |

The frontend displays user-friendly error messages instead of raw stack traces.

Network failures are also handled by the frontend.

## Database

Database name:

    comp3123_assignment2

Collections:

- users
- employees

The users collection stores account information and hashed passwords.

The employees collection stores employee information, ownership references and profile picture paths.

MongoDB is accessed by the application backend using Mongoose.

## Docker Deployment

Docker Compose manages four services:

1. mongo
2. mongo-express
3. backend
4. frontend

The backend connects to MongoDB using the Docker service name mongo.

MongoDB is not exposed directly to the host machine.

Named volumes persist database records, uploaded profile pictures and application logs.

Mongo Express is available locally for database inspection.

The frontend uses Vite inside Docker for local assignment demonstration.

## Logging and Health Check

Winston and Morgan provide local application logging.

Logs are stored in the backend logs directory, which is persisted using a Docker volume.

Logged information includes request methods, paths, response status codes, response times and application events.

Passwords, JWT secrets and full authentication tokens are excluded from application logging.

View backend container logs:

    docker compose logs backend

Health-check endpoint:

    GET http://localhost:5000/health

Example response:

    {
        "status": "UP",
        "database": "connected",
        "timestamp": "2026-12-06T22:22:30.550Z"
    }

The health check verifies backend availability and MongoDB connectivity.

## Testing

The application can be tested using the React interface and Postman.

### API Testing Procedure

1. Start the Docker Compose services.
2. Open Postman.
3. Send a signup request.
4. Send a login request.
5. Copy the returned JWT into Postman's Bearer Token authorization field.
6. Test employee creation, listing, viewing, updating and deletion.
7. Test department and position search.
8. Test multipart profile picture uploads.
9. Test invalid requests and unauthorized access.

### Functional and Security Test Cases

- Successful signup and login
- Invalid login credentials
- Duplicate user registration
- Employee creation and viewing
- Employee updates and deletion
- Department and position search
- Successful profile picture upload
- Invalid image type rejection
- Oversized image rejection
- Protected route redirection
- Invalid or expired JWT handling
- Rate-limit error handling
- Two-user employee ownership isolation

### Two-User Authorization Testing

Create two separate test accounts and create employee records under each account.

Verify that each user can only see and search their own employees.

Attempt to access another user's employee ID through the details and edit routes.

Use API requests to verify that unauthorized update and delete operations are also rejected.

Repeat the tests for both users.

## Sample Test Accounts

The following accounts are intended for local demonstration only and can be created through the signup screen.

| Username | Email | Password |
|---|---|---|
| testuser_a | usera@example.com | TestUserA123 |
| testuser_b | userb@example.com | TestUserB123 |

These are fictional demonstration credentials and are not personal passwords.

## GitHub Repository

https://github.com/moairockman/101554429_comp3123_assignment2_reactjs

## AI Usage

ChatGPT was used to assist with application structure, Docker configuration, troubleshooting, implementation guidance and documentation.

The AI Usage Declaration is submitted separately according to the course requirements.

## Conclusion

EmployeeHub demonstrates the integration of a React frontend with a secure Express backend and MongoDB database.

The application includes authentication, employee management, ownership-based authorization, search, profile picture uploads, error handling and Docker deployment.
