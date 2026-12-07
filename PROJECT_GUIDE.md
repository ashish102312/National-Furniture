# National Furniture & Interiors — Project Guide & Runbook

## 1. Live Deployments & Services

| Service | Platform | URL / Location |
|---|---|---|
| **Storefront (Primary)** | Vercel | https://national-furniture-silk.vercel.app |
| **Storefront (Mirror)** | GitHub Pages | https://vmit123.github.io/National-Furniture/ |
| **Backend API** | Render | https://national-furniture-3.onrender.com |
| **API Health Check** | Render | https://national-furniture-3.onrender.com/api/health |
| **Database** | MongoDB Atlas | Cluster0 (`MONGODB_URI` in Render & `backend/.env`) |
| **SEO / Indexing** | Google Search Console | Verified via `frontend/public/google433dbef2a3e2a432.html` & `sitemap.xml` |

---

## 2. Where Essential Things Live

### Backend (`backend/src/`)
- **Entry & Middleware:** [app.js](backend/src/app.js) (CORS, Helmet, rate limiting, Razorpay raw webhook, `/api` & `/api/v1` routes)
- **Database Seeding:** [seed.js](backend/src/utils/seed.js) — Run `npm run seed` from root to populate 6 categories, 12 products, 3 collections, and 4 articles.
- **Auth & Security:** [authController.js](backend/src/controllers/authController.js), [requireAdmin.js](backend/src/middleware/requireAdmin.js) (`bcryptjs` + JWT + Recovery Key).
- **Orders & Payments:** [orderController.js](backend/src/controllers/orderController.js), [razorpayController.js](backend/src/controllers/razorpayController.js) (`POST /api/create-order`, `POST /api/verify-payment`, `POST /api/razorpay-webhook`).
- **Notifications:** [notificationController.js](backend/src/controllers/notificationController.js), [notificationRoutes.js](backend/src/routes/notificationRoutes.js).

### Frontend (`frontend/`)
- **API Client:** [api.js](frontend/src/services/api.js) (reads `VITE_API_BASE_URL` or `VITE_API_URL`, auto-appends `/api`).
- **SPA Routing on Vercel:** [vercel.json](frontend/vercel.json) (rewrites all routes to `/index.html` so page reloads never 404).
- **Product Card Hover Actions:** [ProductCard.jsx](frontend/src/components/ProductCard.jsx) (Wishlist, Quick View, Add to Bag).
- **Notification Bell:** [Header.jsx](frontend/src/components/Header.jsx) (live unread count, mark read, mark all read).
- **Admin Portal (`/admin`):**
  - Sign In & Recovery: [AdminLogin.jsx](frontend/src/pages/admin/AdminLogin.jsx)
  - Revenue & Orders: [AdminOrders.jsx](frontend/src/pages/admin/AdminOrders.jsx)
  - Studio Broadcasts: [AdminNotifications.jsx](frontend/src/pages/admin/AdminNotifications.jsx)
  - Security (Change Name/Email/Password): [AdminSettings.jsx](frontend/src/pages/admin/AdminSettings.jsx)
- **SEO Files:** [sitemap.xml](frontend/public/sitemap.xml), [google433dbef2a3e2a432.html](frontend/public/google433dbef2a3e2a432.html).

---

## 3. Environment Variables

### Render (`National-Furniture-3` → Environment)
- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — Long random string for admin JWTs
- `CLIENT_ORIGIN` — `http://localhost:5173,http://127.0.0.1:5173,https://vmit123.github.io,https://national-furniture-silk.vercel.app`
- `ADMIN_RECOVERY_KEY` — Secret key for `/admin/login` recovery (default: `NFI-RECOVERY-2026`)
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` — Live Razorpay keys (optional until going live)

### Vercel (`national-furniture` → Settings → Environment Variables)
- `VITE_API_URL` (or `VITE_API_BASE_URL`) — `https://national-furniture-3.onrender.com/api`

---

## 4. Troubleshooting Guide (How to Fix Common Issues)

1. **`Failed to fetch` / CORS error on Vercel:**
   - Ensure you are on `https://national-furniture-silk.vercel.app` (not a random preview URL), and that `CLIENT_ORIGIN` on Render includes that exact URL.
2. **404 Not Found when reloading `/admin/...` or `/furniture` on Vercel:**
   - Ensure [vercel.json](frontend/vercel.json) is present with the `/index.html` rewrite rule.
3. **Only 1 product or empty collections showing:**
   - Run `npm run seed` from the project root to populate MongoDB Atlas.
4. **Forgot Admin Email or Password:**
   - On `/admin/login`, click **Forgot Email or Password?**, enter `ADMIN_RECOVERY_KEY` (default `NFI-RECOVERY-2026`), and set a new email/password.
5. **Change Admin Name, Email, or Password:**
   - Sign in to `/admin` → **Security** (`/admin/settings`).
6. **Backend not running locally:**
   - Run `npm --prefix backend run dev` (nodemon) and `npm --prefix frontend run dev`.
