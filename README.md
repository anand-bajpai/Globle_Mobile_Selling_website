# GlobalPhone — Mobile Phones Platform (MERN Stack)

A full-stack **mobile phones only** platform (MongoDB, Express, React, Node.js)
built around three core modules: **Buy Mobile**, **Sell Mobile**, and
**Repair Mobile**.

```
globalPhone/
├── backend/     Express + MongoDB REST API
└── frontend/    React (Vite) + Tailwind CSS
```

## Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env: set your MongoDB connection string (local or MongoDB Atlas) and a JWT secret
npm run seed        # loads sample mobile categories, products, and an admin user
npm run dev         # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev         # http://localhost:5173
```

Open `http://localhost:5173` in your browser. The frontend proxies `/api`
requests to the backend automatically in development.

## Core Modules

### 1. Buy Mobile
- New Mobiles / Refurbished Mobiles categories
- Product listing with search, category/brand filters, sorting, pagination
- Product details with specs, EMI info, and reviews
- Cart, checkout, and order history with status tracking

### 2. Sell Mobile
- Device Details (brand, model, storage, color)
- IMEI capture
- Condition Assessment (screen, body, battery health, functional issues)
- Photo Upload
- Instant Quote (calculated from device + condition)
- Pickup Scheduling (address + date/time slot)
- Sell Request Tracking (`/sell/requests`, `/sell/requests/:id`)

### 3. Repair Mobile
- Brand & Model selection
- Issue Selection (screen, battery, charging port, camera, etc.)
- Repair Cost Estimate
- Booking (doorstep pickup or store drop-off, date/time slot)
- Repair Tracking (`/repair/requests`, `/repair/requests/:id`)

## Default Admin (after seeding)

- Email: `admin@globalphone.com`
- Password: `admin123`

(There's no admin dashboard UI yet — use the `/api/products`, `/api/orders`,
`/api/sell`, `/api/repair` admin-only endpoints directly, e.g. with Postman,
to manage products and request statuses. This is a good next feature to build.)

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend**: React 18, Vite, React Router, Tailwind CSS, Axios, lucide-react icons

## Responsive Design

The UI is built mobile-first with Tailwind's responsive utilities
(`sm:`, `md:`, `lg:`, `xl:`, `2xl:`), flexible grids, `min-h-[44px]` touch
targets, a sticky header, and a full mobile drawer menu — tested down to
320px with no horizontal scrolling.

## Suggested Next Steps

1. Add an admin dashboard (product/sell-request/repair-request management UI)
2. Add real photo upload storage (e.g. Cloudinary or local disk storage) for
   the Sell Mobile photo step
3. Add real payment gateway integration (Razorpay/Stripe) instead of the
   COD/UPI/Card placeholder options
4. Add wishlist and compare pages (routes are already linked in the navbar)
5. Deploy: backend to Render/Railway, frontend to Vercel/Netlify, database to
   MongoDB Atlas

