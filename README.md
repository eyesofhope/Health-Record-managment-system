# Cloud-Based E-Health Record Management System

A modern, production-style demo web application for clinics and hospitals to manage electronic health records (EHR/EMR) in the cloud.

## Features
- Role-based UI: Admin, Doctor, Nurse, Receptionist, Patient (mocked, no real authentication)
- Dashboard with KPIs, activity feed, quick actions, department overview, and appointments
- Patient management: list, profile, medical history, encounters, lab reports, billing
- Appointment management: calendar, booking, status, doctor assignment
- Encounter/consultation: SOAP notes, vitals, diagnosis, timeline
- Prescriptions: create, link to patient/encounter, active/completed
- Lab reports & documents: upload, categorize, preview placeholder
- Billing summary: invoices, charges, payment status, insurance
- Audit logs: simulated access/edit events, filters
- Settings/admin: departments, staff, role-permission matrix, facility profile
- Patient portal: view own records, appointments, prescriptions, lab reports
- Responsive, accessible, modern UI with light/dark mode

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Backend:** Node.js, Express, TypeScript (mock/in-memory data)
- **Database:** PostgreSQL schema design (demo uses in-memory or JSON)

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

- The frontend runs on [http://localhost:5173](http://localhost:5173)
- The backend runs on [http://localhost:4000](http://localhost:4000)

## Authentication
- **Demo only:** No real authentication. Use the role switcher in the UI to simulate different user roles.
- Code is structured for easy integration of real authentication in the future.

## Folder Structure
- `frontend/` — React app (components, pages, layouts, mock-auth, etc.)
- `backend/` — Express API (modules for each domain, seed, shared types)

## Development Notes
- All data is mock/in-memory for demo purposes
- See comments in code for where to add real authentication and database integration
- Use the role switcher to test different permissions and UI states

## License
MIT
