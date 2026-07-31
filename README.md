# CampusHub AI — Phase 1 (Foundation)

This is the **first build increment** of CampusHub AI, a College ERP + Placement + AI Career Platform.

## What's fully working in this phase

- **Auth system (end-to-end, real, working)**: register, email verification, login, logout,
  JWT access + refresh token rotation via HTTP-only cookies, forgot/reset password, protected routes, RBAC (`student`, `admin`, `superadmin`).
- **Notes Sharing module (end-to-end, real, working)**: upload PDF/DOCX/PPT, list with search/filter/pagination,
  download (with counter), like, bookmark, comment, delete (owner or admin).
- **Student dashboard**: profile completion %, role/department summary, recent notes feed — all pulled from real API calls.
- Production middleware: Helmet, rate limiting, Mongo sanitization, centralized error handling, Winston logging, Zod validation.

## What is scaffolded but NOT built yet

Everything else in the original spec — Events, Placements, Announcements, Resource Center, the 5 AI modules (resume review,
mock interview, quiz generator, notes summarizer, career recommendation), real-time notifications, global search, analytics
charts, admin panel screens, Docker/CI — is **not included** in this zip. Building all of that to the same "no placeholder code"
standard is a multi-week project. Tell me which module to build next and I'll add it the same way: real models, real controllers,
real routes, real wired-up frontend pages, no stubs.

## Setup

### Backend
\`\`\`bash
cd server
cp .env.example .env   # fill in MongoDB URI, JWT secrets, SMTP credentials
npm install
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd client
cp .env.example .env
npm install
npm run dev
\`\`\`

Frontend runs on `http://localhost:5173`, backend on `http://localhost:5000`, Vite proxies `/api` and `/uploads` to the backend.

## Folder structure

\`\`\`
campushub-ai/
├── server/
│   └── src/
│       ├── config/         # DB connection
│       ├── controllers/    # auth, notes
│       ├── middlewares/    # auth, upload, error handling
│       ├── models/         # User, Note (Mongoose schemas)
│       ├── routes/         # /api/auth, /api/notes
│       ├── validators/     # Zod request validation
│       └── utils/          # logger, mailer, ApiError/ApiResponse, asyncHandler
└── client/
    └── src/
        ├── api/            # axios instance + endpoint wrappers, auto refresh-on-401
        ├── redux/          # auth slice + store
        ├── routes/         # ProtectedRoute (RBAC-aware)
        ├── components/     # Navbar, Spinner
        └── pages/          # Landing, Login, Register, Dashboard, Notes list/upload
\`\`\`

## Environment variables (server/.env)

| Variable | Purpose |
|---|---|
| MONGO_URI | MongoDB connection string |
| ACCESS_TOKEN_SECRET / REFRESH_TOKEN_SECRET | JWT signing secrets |
| SMTP_HOST/PORT/USER/PASS/FROM | Email verification & password reset |
| CLIENT_URL | Used for CORS and email links |
| CLOUDINARY_* / GEMINI_API_KEY | Reserved for later modules (not used yet) |

## Next steps (say the word and I'll build any of these next, same standard)

1. Admin Panel (manage students/departments/notes/events, dashboard analytics)
2. Event Management (create/register/QR attendance/email confirmation)
3. Placement Portal (companies, eligibility, applications, statistics)
4. Announcements + real-time notifications
5. AI modules via Gemini (resume review, mock interview, quiz generator, notes summarizer, career recommendation)
6. Docker + GitHub Actions deployment pipeline
