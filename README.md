
# Job Application Tracker

A full-stack MERN web application designed to help students and job seekers organize, monitor, and manage their job applications in one place.

## 1. Problem Statement

Job seekers often apply to multiple companies and find it difficult to track application details, interview progress, and application status. Managing this information manually can lead to confusion and missed opportunities.

The Job Application Tracker provides a centralized dashboard to manage applications efficiently.

## 2. Key Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications with confirmation.
- Search applications by company name or job role.
- Filter applications by status.
- Track application statistics through dashboard cards.
- Store application data permanently using MongoDB.
- Validate required form fields.
- Display success and error messages.
- Responsive dark-themed user interface.
- Automatic scrolling to application forms on mobile devices.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| CSS | Styling and responsive design |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling and validation |
| Git and GitHub | Version control |
| Code0 | AI-assisted development |
| VS Code | Development environment |

## 4. System Architecture

The application follows a three-tier architecture.

```text
React Frontend
      |
      | HTTP Requests / REST API
      v
Node.js + Express Backend
      |
      | Mongoose
      v
MongoDB Atlas Database
```

The React frontend communicates with the Express backend through REST APIs. The backend processes requests, validates data, and performs database operations using Mongoose.

## 5. Project Structure

```text
Job-Application-Tracker/
|
|-- backend/
|   |-- config/
|   |   |-- db.js
|   |-- controllers/
|   |   |-- jobController.js
|   |-- models/
|   |   |-- Job.js
|   |-- routes/
|   |   |-- jobRoutes.js
|   |-- .env.example
|   |-- server.js
|   |-- package.json
|
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |-- index.html
|   |-- package.json
|   |-- vite.config.js
|
|-- screenshots/
|   |-- Application_Demonstration.pdf
|
|-- .gitignore
|-- README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm (tested with Node.js v24.21.0 and npm 11.19.0)
- Git
- MongoDB Atlas account or a MongoDB connection
- VS Code or another code editor

### Backend Setup

Open a terminal in the project root.

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

Replace the placeholder with your own valid MongoDB connection string.

For MongoDB Atlas, create a database user and add your current public IP address to the project IP Access List.

Keep the database credentials private and never commit the actual `.env` file.

Start the backend server:

```bash
node server.js
```

The backend runs at:

http://127.0.0.1:5000

### Frontend Setup

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the application in a browser:

http://localhost:5173

On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted.

### Code Quality and Production Build

From the project root:

```bash
cd frontend
npm run lint
npm run build
```

The production build is generated inside the frontend `dist` folder.

## 7. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server health check |
| GET | /api/jobs | Retrieve all applications |
| GET | /api/jobs/:id | Retrieve a specific application |
| POST | /api/jobs | Create a new application |
| PUT | /api/jobs/:id | Update an application |
| DELETE | /api/jobs/:id | Delete an application |

## 8. Database Design

**Database Name:** `job_tracker`

**Collection Name:** `jobs`

| Field | Data Type | Description |
|---|---|---|
| company | String | Company name |
| jobRole | String | Applied job role |
| location | String | Job location |
| jobType | String | Employment type |
| status | String | Application status |
| appliedDate | Date | Application date |
| jobLink | String | Job application URL |
| notes | String | Additional information |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Record update timestamp |

### Supported Application Statuses

- Applied
- Interview
- Offered
- Rejected

### Supported Employment Types

- Internship
- Full-time
- Part-time
- Contract

## 9. Application Demonstration

Application screenshots are available in the following PDF document:

[View Application Demonstration](screenshots/Application_Demonstration.pdf)

The document contains nine screenshots demonstrating:

- Dark mode dashboard.
- Add and Edit Application forms.
- Search functionality.
- Delete confirmation.
- MongoDB database storage and update verification.
- Responsive mobile dashboard.
- Mobile application form.

The application uses sample job application data for demonstration purposes.

## 10. Testing and Validation

The major application workflows were manually tested during development.

| Test Case | Expected Result | Status |
|---|---|---|
| Add application | Application is created successfully | Passed |
| Database verification | Application is stored in MongoDB | Passed |
| Edit application | Existing details are updated | Passed |
| Search application | Matching applications are displayed | Passed |
| Status filtering | Selected status results are displayed | Passed |
| Dashboard statistics | Counts update after changes | Passed |
| Delete application | Selected record is removed | Passed |
| Form validation | Invalid or incomplete required inputs are rejected | Passed |
| Data persistence | Records remain after refresh and server restart | Passed |
| Responsive design | Application works across tested screen sizes | Passed |
| Backend error handling | Error message appears when backend is unavailable | Passed |
| Production build | Frontend builds successfully | Passed |
| ESLint code quality check | Zero errors and warnings | Passed |

### Final Code Quality and Build Results

| Verification | Result |
|---|---|
| ESLint errors | 0 |
| ESLint warnings | 0 |
| Vite version | 8.4.6 |
| Modules transformed | 17 |
| CSS bundle size | 5.55 kB |
| JavaScript bundle size | 224.86 kB |
| Production build time | 7.96 seconds |
| Build status | Successful |

Functional testing was performed manually. An automated functional test suite has not been implemented.

## 11. Bugs Identified and Resolved

### Issue 1: Invalid MongoDB Object ID Handling

An issue was identified in the initial Object ID validation logic.

**Resolution:**

- Updated the validation logic using Mongoose Object ID validation.
- Added appropriate responses for invalid and missing records.

### Issue 2: Backend Route Not Found

The API initially returned a route-not-found response because an older backend process was still running.

**Resolution:**

- Identified and stopped the existing process.
- Restarted the updated backend server.
- Verified the API endpoints.

### Issue 3: Mobile Form Visibility

During mobile testing, the Add Application form appeared below the dashboard cards, requiring manual scrolling.

**Resolution:**

- Used React's useRef and useEffect hooks.
- Implemented automatic scrolling using scrollIntoView.
- Retested Add and Edit operations in mobile view.

### Issue 4: React Effect State Update

ESLint detected a synchronous state update in the initial data-fetching effect.

**Resolution:**

- Refactored the initial API request to update state through asynchronous promise handlers.
- Added effect cleanup to prevent state updates after component unmount.
- Verified that ESLint completed with zero errors and warnings.
- Successfully rebuilt the frontend.

## 12. Code0 Development Experience

The Code0 VS Code extension was used during backend development. Generated suggestions were reviewed and independently verified before integration.

### Activity 1: Express Server Setup

**How Code0 helped:**

- Generated the initial Express server structure.
- Configured middleware and environment variables.
- Implemented a health-check endpoint.
- Added basic error handling.

**Independent verification:**

- Reviewed the generated server code.
- Started the backend manually.
- Tested the health-check endpoint in the browser.
- Tested an invalid route to verify the error response.

**Outcome:**

A functional backend server with basic middleware and error handling was established.

### Activity 2: MongoDB Job Schema

**How Code0 helped:**

- Generated the Mongoose schema for job applications.
- Added required field validation.
- Defined application status and employment type options.
- Configured default values and timestamps.

**Independent verification:**

- Tested valid application data.
- Tested missing required fields.
- Tested an invalid application status.
- Verified the default application status.
- Used asynchronous Mongoose validation.

**Outcome:**

A structured database model with appropriate field validation was implemented.

### Activity 3: CRUD API Development

**How Code0 helped:**

- Generated controller functions for CRUD operations.
- Created Express API routes.
- Integrated the routes with the backend server.
- Assisted in correcting Object ID validation and application date handling.

**Independent verification:**

- Reviewed the generated controller and route code.
- Tested create, retrieve, update, and delete operations using PowerShell.
- Verified that application data was stored in MongoDB.
- Checked the application after updating and deleting records.

**Outcome:**

Functional REST APIs were implemented for managing job applications.

### Additional Development

Code0 was also attempted for frontend development, but the free model request limit was reached.

The remaining frontend implementation, styling, integration, and debugging were completed with ChatGPT assistance. I applied and reviewed the code and manually tested the application workflows.

Code0 was used for the three backend development activities described above.

## 13. Security and Error Handling

- Database credentials are stored in environment variables.
- The `.env` file is excluded from version control.
- A sample `.env.example` file is provided for setup.
- Required fields are validated.
- Invalid database IDs are handled.
- Missing records return appropriate error responses.
- Delete operations require user confirmation.
- Backend connection errors are displayed in the frontend.
- MongoDB Atlas IP access restrictions are used to control database connectivity.

## 14. Known Limitations

- User authentication and authorization are not implemented.
- The application is currently a single-user prototype.
- CORS is unrestricted for local development.
- Before public deployment, authentication, authorization, and a restricted CORS policy are needed.
- The frontend uses a local backend API address.
- The application has not been deployed publicly.
- Pagination is not implemented.
- Job links and notes are editable but are not displayed in the main table.
- Testing is manual rather than automated.

## 15. Future Enhancements

- User registration and login.
- Individual user dashboards.
- Interview reminders and notifications.
- Export applications to CSV or Excel.
- Application analytics and visualizations.
- Advanced search and filtering.
- Automated testing.
- Cloud deployment.

## 16. Conclusion

The Job Application Tracker demonstrates practical full-stack development using the MERN stack. It integrates a responsive frontend, REST APIs, database operations, validation, and error handling.

The project also demonstrates AI-assisted development using Code0, independent verification, debugging, code quality improvements, and manual functional testing.

## Developer

**Chandrakala**

B.Tech - Computer Science and Engineering (Data Science)

GITAM (Deemed to be University), Bengaluru

Developed as part of the Frigga Cloud Software Developer Internship Assessment.
