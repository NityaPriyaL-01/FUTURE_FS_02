# Mini CRM - Client Lead Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing client leads. Built as a college internship project with a clean, professional interface.

## Features

- **Admin Authentication** - Secure login with JWT-based authentication
- **Lead Management** - Create, view, update, and delete client leads
- **Status Tracking** - Track leads through stages: New → Contacted → Converted
- **Follow-up Notes** - Add and view notes for each lead
- **Search & Filter** - Search by name/email, filter by status and source
- **Analytics Dashboard** - Real-time stat cards showing lead counts
- **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **MongoDB** | Database (local instance) |
| **Express.js** | Backend REST API framework |
| **React.js** | Frontend UI library |
| **Node.js** | JavaScript runtime |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Mongoose** | MongoDB ODM |
| **Axios** | HTTP client for API calls |
| **React Router** | Client-side routing |
| **Vite** | Frontend build tool |

## Project Structure

```
CRMapplication/
├── backend/
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # Mongoose schemas (Admin, Lead)
│   ├── routes/            # Express route handlers (auth, leads)
│   ├── .env               # Environment variables
│   ├── package.json
│   ├── seed.js            # Database seeder script
│   └── server.js          # Express server entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/           # Axios instance with JWT interceptor
│   │   ├── components/    # Reusable components (LeadModal)
│   │   ├── context/       # Auth context provider
│   │   ├── pages/         # Login & Dashboard pages
│   │   ├── App.jsx        # Route configuration
│   │   ├── index.css      # Global styles
│   │   └── main.jsx       # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MongoDB Community Server** - [Download](https://www.mongodb.com/try/download/community)
   - Install with default settings (runs as a Windows service on port 27017)
   - Verify MongoDB is running: `net start MongoDB`

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd CRMapplication

# 2. Install backend dependencies
cd backend
npm install

# 3. Configure environment variables
# Edit backend/.env (already configured with defaults):
# PORT=5000
# MONGO_URI=mongodb://127.0.0.1:27017/mini_crm
# JWT_SECRET=mini_crm_jwt_secret_key_2026
# ADMIN_EMAIL=admin@minicrm.com
# ADMIN_PASSWORD=Admin@123

# 4. Start the backend server
npm start
# Expected output: "MongoDB connected successfully" + "Server running on port 5000"

# 5. In a new terminal - Register admin account
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@minicrm.com","password":"Admin@123"}'

# 6. Seed sample lead data
npm run seed
# Expected output: "Seeded 5 sample leads successfully"

# 7. Install and start the frontend
cd ../frontend
npm install
npm start
# App opens at http://localhost:3000
```

### Default Login Credentials

- **Email:** admin@minicrm.com
- **Password:** Admin@123

## API Documentation

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:------------:|
| POST | `/api/auth/register` | Register new admin | No |
| POST | `/api/auth/login` | Login & get JWT token | No |

### Leads

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:------------:|
| POST | `/api/leads` | Create a new lead (public form) | No |
| GET | `/api/leads` | Get all leads (with search/filter) | Yes |
| GET | `/api/leads/analytics` | Get lead counts by status | Yes |
| GET | `/api/leads/:id` | Get single lead details | Yes |
| PUT | `/api/leads/:id` | Update lead details | Yes |
| PATCH | `/api/leads/:id/status` | Update lead status only | Yes |
| POST | `/api/leads/:id/notes` | Add a follow-up note | Yes |
| DELETE | `/api/leads/:id` | Delete a lead | Yes |

### Query Parameters (GET /api/leads)

| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Search by name or email (partial match) |
| `status` | string | Filter: `new`, `contacted`, `converted` |
| `source` | string | Filter: `Website`, `Referral`, `Social Media`, `Advertisement`, `Other` |

### Example API Calls

```bash
# Public - Create a lead
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@email.com","source":"Website","message":"Interested in services"}'

# Protected - Get all leads (with Bearer token)
curl -H "Authorization: Bearer <your-jwt-token>" \
  http://localhost:5000/api/leads

# Protected - Search and filter
curl -H "Authorization: Bearer <your-jwt-token>" \
  "http://localhost:5000/api/leads?search=john&status=new&source=Website"

# Protected - Update lead status
curl -X PATCH http://localhost:5000/api/leads/<lead-id>/status \
  -H "Authorization: Bearer <your-jwt-token>" \
  -H "Content-Type: application/json" \
  -d '{"status":"converted"}'

# Protected - Add a note
curl -X POST http://localhost:5000/api/leads/<lead-id>/notes \
  -H "Authorization: Bearer <your-jwt-token>" \
  -H "Content-Type: application/json" \
  -d '{"text":"Followed up with client - positive response"}'
```

## Screenshots

*(Add screenshots here for your portfolio)*

## Future Enhancements

- Email notifications for new leads
- Export leads to CSV/Excel
- Lead assignment to multiple admins
- Activity timeline/log
- Advanced analytics with charts

## License

MIT