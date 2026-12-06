# National Furniture and Interiors

Full-stack furniture storefront, editorial journal, notification system, and admin CMS built with React, Vite, Three.js, Express, and MongoDB (with a local JSON fallback for development when MongoDB is not running).

## Live Deployments

- **Frontend (Vercel):** https://national-furniture-silk.vercel.app
- **Frontend (GitHub Pages):** https://vmit123.github.io/National-Furniture/
- **Backend API (Render):** https://national-furniture-3.onrender.com
- **API Health Check:** https://national-furniture-3.onrender.com/api/health

## Tech Stack

- **Frontend:** React 18, Vite 5, React Router 6, Tailwind CSS 3, Framer Motion, Three.js (`@react-three/fiber`, `@react-three/drei`), React Hook Form + Zod, Lucide React
- **Backend:** Node.js (ESM), Express 4, Mongoose 8, JWT (`jsonwebtoken`), `bcryptjs`, Zod, Helmet, CORS, Morgan, `express-rate-limit`, Cloudinary

## Project Structure

```text
.
├── package.json              # Root scripts for running frontend, backend, and seeding
├── frontend/                 # Vite + React storefront & admin UI
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── App.jsx           # Public & /admin routes
│       ├── components/       # UI & 3D workshop scene components
│       ├── context/          # AuthContext
│       ├── data/             # Static/fallback data
│       ├── pages/            # Storefront pages + pages/admin/*
│       ├── services/         # API client services
│       └── utils/
└── backend/                  # Express API server
    ├── .env.example
    ├── package.json
    └── src/
        ├── app.js            # Express app, middleware, /api/* routes
        ├── server.js         # Entry point
        ├── config/           # DB connection (MongoDB / local-json-dev)
        ├── controllers/
        ├── middleware/       # Rate limiter, error handlers, auth
        ├── models/           # Admin, Article, Category, Collection, Enquiry, NewsletterSubscriber, Notification, NotificationCampaign, NotificationPreference, Product
        ├── routes/
        └── utils/            # seed.js
```

## Getting Started

### 1. Install Dependencies

```bash
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure Environment Variables

Copy the example env files and update values as needed:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**`backend/.env`:**
- `PORT` (default: `5000`)
- `NODE_ENV` (`development`)
- `CLIENT_ORIGIN` (comma-separated allowed origins, e.g. `http://localhost:5173,http://127.0.0.1:5173,https://vmit123.github.io,https://national-furniture-silk.vercel.app`)
- `MONGODB_URI` (default: `mongodb://127.0.0.1:27017/nfi_store`)
- `JWT_SECRET` (set a long random secret, min 32 chars)
- `JWT_EXPIRES_IN` (default: `1d`)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (optional, for media uploads)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` (used by the seed script)

**`frontend/.env`:**
- `VITE_API_BASE_URL` (default: `http://localhost:5000/api`)

### 3. Seed the Database (Optional)

```bash
npm run seed
```

### 4. Run in Development

Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`
- Health check: `GET /api/health`

## Available Scripts (Root)

- `npm run dev:backend` — Start Express server with `nodemon`
- `npm run dev:frontend` — Start Vite dev server
- `npm run build:frontend` — Build frontend for production
- `npm run start:backend` — Start Express server with `node`
- `npm run seed` — Run `backend/src/utils/seed.js`

## Routes Overview

### Frontend
- **Storefront:** `/`, `/furniture`, `/furniture/:slug`, `/products`, `/products/:slug`, `/collections`, `/design-services`, `/journal`, `/journal/:slug`, `/our-story`, `/contact`, `/privacy`
- **Admin:** `/admin/login`, `/admin`, `/admin/products`, `/admin/categories`, `/admin/enquiries`, `/admin/newsletter`

### Backend API (`/api`)
- `GET /api/health` — Service and database status (`mongodb` or `local-json-dev`)
- `/api/auth` — Admin authentication
- `/api/products` — Product catalog
- `/api/categories` — Product categories
- `/api/collections` — Curated collections
- `/api/articles` — Journal articles
- `/api/enquiries` — Customer enquiries
- `/api/newsletter` — Newsletter subscriptions
- `/api/admin` — Admin management endpoints
