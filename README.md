1. Project Title
----------------
Issue & Project Tracker — Frontend

2. Candidate Information
------------------------
Name: Aishee Goswami

Email: aisgoswami@deloitte.com

Assessment Batch: EAAS JAVA AUG_SEP

3. Project Overview

This frontend application provides a client UI for managing projects and issues. It allows authenticated users to view dashboards, create and update issues and projects, and browse assigned items. The UI delegates data persistence and authentication to a separate backend REST API.

Key features:
- User authentication (JWT-based)
- Issue CRUD (create, read, update, delete)
- Project CRUD
- Role-based pages for owners and assignees
- Shared UI components (header, sidebar, issue-cards)

4. Technology Stack
- Backend: REST API (configurable; e.g., Spring Boot, Node/Express, or other). Set `apiBaseUrl` in `src/environments`.
- Frontend: Angular (TypeScript, RxJS, Angular CLI)
- Database: Managed by backend (e.g., MySQL, PostgreSQL, MongoDB)

5. Setup Instructions

Provide steps to run the project locally:

1. Clone the repository

```bash
git clone https://github.com/Deloitte-US-Consulting/week4-aishee_goswami
cd FrontEnd
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables / API endpoint

- Edit `src/environments/environment.development.ts` (or `environment.ts`) and set `apiBaseUrl` to point at your backend. Alternatively adjust `proxy.conf.json` to forward `/api` to your backend during development.

4. Start the backend

- Start the backend server (see the backend README). Example:

```bash
# For a Node backend
cd ../backend
npm install
npm start

# OR for a Spring Boot backend
mvn spring-boot:run
```

5. Start the frontend

```bash
cd FrontEnd
npm start
# or for Angular CLI
ng serve
```

6. Run tests

```bash
npm test
```

6. Assumptions

- A RESTful backend exists and exposes endpoints for authentication, issues, projects, and users.
- Authentication is JWT-based; tokens are stored client-side (localStorage/sessionStorage) by `AuthService`.
- Email notifications and background jobs are handled by the backend (not implemented in the frontend).
- File uploads, advanced search, and reporting features are backend-dependent and may be out of scope.

7. Known Limitations
- Password reset functionality not implemented in frontend.
- Search/filtering is basic and may be case-sensitive depending on backend support.
- Some pages may lack full validation and edge-case handling.
- Test coverage may be incomplete for all components; unit tests exist for core services and guards but should be expanded.
