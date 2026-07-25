# GlobalPhone Frontend

React (Vite) + Tailwind CSS frontend for the GlobalPhone e-commerce site.

## Setup

```bash
cd frontend
npm install
npm run dev      # starts dev server on http://localhost:5173
```

Make sure the backend is running on `http://localhost:5000` (Vite is configured
to proxy `/api` requests to it — see `vite.config.js`).

## Structure

- `src/api/axios.js` — pre-configured axios instance that attaches the JWT token
- `src/context/AuthContext.jsx` — login/register/logout state, persisted in localStorage
- `src/context/CartContext.jsx` — cart state, persisted in localStorage
- `src/components/` — Navbar, TopBar, Footer, Hero, CategoryList, ProductCard, PromoBanners, Brands, QuickLinks
- `src/pages/` — Home, ProductListing, ProductDetail, Cart, Login, Register, Checkout, Orders, OrderDetail

## Pages / Routes

| Route              | Page            |
|---------------------|-----------------|
| `/`                  | Home            |
| `/products`          | Product listing (filters: category, brand, keyword, sort) |
| `/products/:id`      | Product detail + reviews |
| `/cart`              | Shopping cart   |
| `/login`             | Login           |
| `/register`          | Register        |
| `/checkout`          | Checkout (address + payment method) |
| `/orders`            | Order history (requires login) |
| `/orders/:id`        | Order detail + status tracker |

## Notes

- Run the backend's `npm run seed` first so the Home page and listing page show sample products.
- Cart persists in the browser's localStorage; login is required only at checkout.
