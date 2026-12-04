# National Furniture & Interiors

A complete, full-stack furniture & interior architecture website built with **React**, **Three.js**, **Tailwind CSS**, **Node.js**, **Express**, and **MongoDB**.

---

## What We Built (In Simple Words)

### 1. Interactive 3D Workshop Homepage
- **Animated 3D Hero (`Hero3D` & `WorkshopScene`)**: When you open the homepage, five miniature craftsmen build a luxury sofa live in 3D—carrying timber planks, measuring and sawing, assembling the frame, adding upholstery, placing cushions, and celebrating the finished piece.
- **Interactive Controls**: You can jump to any of the 6 build steps using the dots, pause/play the animation, hover over the craftsmen or sofa, and move your mouse or scroll to shift the camera view.
- **Homepage Sections**:
  - Top announcement bar with promo code (`EXTRA10K`)
  - Clean sticky navigation bar & mobile drawer menu
  - 4 Atelier trust highlights (10-Year Structural Warranty, White-Glove Setup, 0% EMI, Direct Atelier Value)
  - **Explore by Room** (6 room categories loaded from the backend)
  - **Curator's Signature Pieces** (featured furniture cards loaded from the backend)
  - **Built by Hand** craftsmanship showcase
  - **Complete Interior Architecture** 3-step turnkey design process
  - **Book Your Complimentary Design Consultation** (live form + Bengaluru studio selector)
  - **Patron Residences** showcase stories & **Patron Circle** newsletter signup

### 2. Full Storefront Pages
- **Furniture Catalogue (`/furniture`)**: Filter by room category, search by keyword/material/SKU, sort by price or newest, and browse pages.
- **Product Detail Page (`/furniture/:slug`)**: Multiple product images, dimensions, materials, timber/upholstery finish selector, and a built-in custom-dimension enquiry form.
- **Design Services (`/design-services`)**: Turnkey interior design workflow and consultation booking form.
- **Collections (`/collections`)**: Curated lookbooks linked directly to matching furniture pieces.
- **Journal (`/journal` & `/journal/:slug`)**: Editorial articles on kiln-dried teak, mortise-and-tenon joinery, lighting, and leather care.
- **Our Story (`/our-story`)**: Brand heritage and craftsmanship pillars.
- **Contact Us (`/contact`)**: Studio locations in Bengaluru (Indiranagar, Whitefield, HSR Layout) & Hyderabad (Jubilee Hills), plus a direct enquiry form.
- **Privacy & Unsubscribe (`/privacy`)**: Data consent details and a working newsletter unsubscribe form.

### 3. Working Backend & All Forms
Every form on the website sends data to the Express backend (`/api/...`) with validation and rate limiting:
- **Consultation & Contact Forms** (`POST /api/enquiries`): Validates name, phone, email, room interest, budget, timeline, and consent checkbox, then saves the enquiry.
- **Newsletter Signup** (`POST /api/newsletter/subscribe`): Saves email + consent and prevents duplicate active signups.
- **Newsletter Unsubscribe** (`POST /api/newsletter/unsubscribe`): Marks subscribers as unsubscribed immediately.
- **Database Mode**: Connects to **MongoDB** when `MONGODB_URI` is set in `backend/.env`. If MongoDB is not running locally in development, it automatically falls back to saving data in `backend/src/data/localDb.json` so everything works right away.

### 4. Protected Admin Dashboard
- **Admin Login (`/admin/login`)**: Secured with JWT tokens and `bcryptjs` hashed passwords.
- **Dashboard Overview (`/admin`)**: Shows counts of active products, categories, new enquiries, and newsletter subscribers.
- **Manage Products (`/admin/products`)**: Add, edit, feature, activate/deactivate, or delete furniture pieces.
- **Manage Categories (`/admin/categories`)**: Add, edit, or delete room categories.
- **Manage Enquiries (`/admin/enquiries`)**: View customer consultation requests and update their status (`new`, `contacted`, `qualified`, `closed`).
- **Manage Newsletter (`/admin/newsletter`)**: View subscribers and reactivate or unsubscribe them.

---

## Project Structure

```text
national-furniture/
├── backend/                # Node.js + Express + Mongoose REST API
│   ├── src/
│   │   ├── config/         # Database & Cloudinary config
│   │   ├── controllers/    # Route handlers (auth, products, categories, enquiries, etc.)
│   │   ├── middleware/     # JWT admin auth, Zod validation, rate limits, error handling
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Public & protected API routes
│   │   ├── utils/          # Seed script, demo data, repository layer
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── frontend/               # React + Vite + Tailwind CSS + Three.js
│   ├── src/
│   │   ├── components/     # Header, Footer, Hero3D, WorkshopScene, Cards, Forms
│   │   ├── context/        # Admin auth session context
│   │   ├── pages/          # Public pages & Admin dashboard pages
│   │   ├── services/       # API client
│   │   └── utils/          # INR currency & date formatters
│   └── .env.example
└── package.json            # Root convenience scripts
```

---

## How to Run Locally

### 1. Install Dependencies
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 2. (Optional) Configure Environment Variables
Copy the example files if you want to connect your own MongoDB database:
- `backend/.env.example` → `backend/.env`
- `frontend/.env.example` → `frontend/.env`

If using MongoDB / MongoDB Atlas, seed the initial data once:
```bash
npm run seed
```
*(If you skip `backend/.env`, the app still runs out of the box using local JSON storage in development.)*

### 3. Start Backend & Frontend
Open two terminals in the project root:

Terminal 1 (Backend API on port `5000`):
```bash
npm run dev:backend
```

Terminal 2 (Frontend app on port `5173`):
```bash
npm run dev:frontend
```

### 4. Open in Browser
- **Website:** `http://localhost:5173`
- **Admin Login:** `http://localhost:5173/admin/login`
  - Default dev credentials: `admin@nfiatelier.example` / `ChangeMeStrong!2026` *(change these in `backend/.env` before deploying to production)*.
