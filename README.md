# Keerthi G — Portfolio Architecture Guide

This project is organized with a clean separation between the **Backend (Express API)**, **Frontend (React + Vite)**, and **Shared Types** for easy understanding and smooth maintenance.

## Folder Structure

```text
├── backend/                     # Backend — Express REST API
│   ├── app.ts                   # Express app setup, security headers, error handlers
│   ├── data/
│   │   └── portfolioData.ts     # Authoritative portfolio data served by the API
│   ├── middleware/
│   │   └── validation.ts        # Input validation & contact form rate limiter
│   └── routes/
│       ├── portfolioRoutes.ts   # GET /api/health, /api/portfolio, /api/projects, /api/skills
│       └── contactRoutes.ts     # POST /api/contact (validated inquiry submission)
│
├── shared/                      # Shared TypeScript contracts
│   └── portfolio.ts             # Types shared by both backend & frontend
│
├── frontend/                    # Frontend — React + TypeScript + Tailwind CSS
│   ├── api/
│   │   └── portfolioClient.ts   # Typed HTTP client calling backend /api/* routes
│   ├── assets/                  # Frontend image assets
│   ├── context/
│   │   └── PortfolioContext.tsx # Loads live API data with instant fallback snapshot
│   ├── components/              # UI sections, animations, modal, command palette
│   ├── data/
│   │   └── portfolioData.ts     # Type re-exports & initial fallback snapshot
│   ├── App.tsx                  # Root layout, theme persistence, Ctrl/Cmd+K palette
│   ├── index.css                # Tailwind v4 config & GPU-composited animations
│   └── main.tsx                 # React entry point
│
├── index.html                   # HTML shell loading /frontend/main.tsx
├── public/assets/aistudio/      # Static assets (resume PDF & transparent portrait)
├── server.ts                    # Entry point: runs Express + Vite dev middleware (port 3000)
├── vite.config.ts               # Vite frontend build configuration
└── package.json                 # Run scripts & dependencies
```

## Backend API Endpoints

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| `GET` | `/api/health` | Simple API health check |
| `GET` | `/api/portfolio` | Full portfolio dataset (profile, experience, education, projects, skills, workflow) |
| `GET` | `/api/projects` | List projects with optional `?category=` and `?q=` filtering |
| `GET` | `/api/projects/:id` | Single project details (`404` if not found) |
| `GET` | `/api/skills` | Skill groups with optional `?group=` filtering |
| `POST` | `/api/contact` | Validates name, email, and message with rate limiting and returns a reference ID |

## Scripts

- `npm run dev` — Starts the Express backend + Vite frontend together on port `3000`
- `npm run build` — Builds the production frontend bundle into `dist/`
- `npm start` — Starts the production server on port `3000`
- `npm run lint` — Runs TypeScript type-checking across `backend/`, `shared/`, `frontend/`, and `server.ts`
