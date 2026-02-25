# Ethara AI HRMS — Frontend

Next.js frontend for **Ethara AI HRMS** (Human Resource Management System), a lightweight HR tool for employee and attendance management.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4, shadcn/ui, Radix UI
- **Data**: TanStack Table (sorting, filtering, pagination)
- **Icons**: Lucide React

## Features

- **Dashboard** — Stats overview: total employees, today's present/absent/not marked, total present days
- **Employee Management** — List, add, delete employees with search and pagination
- **Attendance** — Mark attendance (Present/Absent) for today; view per-employee attendance history
- **Today Status** — Each employee row shows today's status; quick mark-attendance icon when not marked

## Project Structure

```
frontend/
├── app/
│   ├── (dashboard)/           # Dashboard layout (sidebar + header)
│   │   ├── page.tsx           # Dashboard stats
│   │   └── employees/
│   │       ├── page.tsx       # Employee list
│   │       └── [id]/page.tsx  # Employee attendance detail
│   ├── api/hrms/[...path]/    # API proxy to backend
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── attendance/            # Mark dialog, attendance list, columns
│   ├── employees/             # Add dialog, actions, columns
│   ├── sidebar/               # Nav, org display, user menu
│   ├── ui/                    # shadcn components
│   └── dashboard-header.tsx
└── lib/
    ├── api.ts                 # API client (employees, attendance, stats)
    └── types.ts               # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running (see `py-backend/README.md`)

### Install & Run

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create `.env.local` in the frontend root:

```env
API_URL=http://localhost:8000
```

- **Server-side**: Fetches directly from `API_URL` (e.g. `http://localhost:8000/api/...`)
- **Client-side**: Uses same-origin proxy at `/api/hrms/*` which forwards to `API_URL/api/*`

### Build

```bash
npm run build
npm start
```

## API Integration

| Endpoint              | Usage                          |
|-----------------------|--------------------------------|
| `GET /api/employees`  | List employees (with today_status) |
| `POST /api/employees` | Create employee                |
| `DELETE /api/employees/:id` | Delete employee         |
| `GET /api/employees/:id/attendance` | List attendance      |
| `POST /api/attendance` | Mark attendance              |
| `GET /api/stats`      | Dashboard stats                |

## Scripts

| Command       | Description              |
|---------------|--------------------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Production build       |
| `npm start`   | Start production server |
| `npm run lint` | Run ESLint             |
