# GlobalPhone Backend

Node.js + Express + MongoDB (Mongoose) REST API for the GlobalPhone e-commerce site.

## Setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env and set MONGO_URI, JWT_SECRET etc.
npm run seed      # loads sample categories, products, and an admin user
npm run dev        # starts server with nodemon on http://localhost:5000
```

Admin login after seeding: `admin@globalphone.com` / `admin123`

## API Endpoints

### Auth
- `POST /api/auth/register` — { name, email, password, phone }
- `POST /api/auth/login` — { email, password }
- `GET /api/auth/profile` — (auth) get current user
- `PUT /api/auth/profile` — (auth) update current user

### Products
- `GET /api/products` — query: keyword, category, brand, minPrice, maxPrice, condition, sort, page, limit, featured
- `GET /api/products/:id`
- `POST /api/products` — (admin)
- `PUT /api/products/:id` — (admin)
- `DELETE /api/products/:id` — (admin)
- `POST /api/products/:id/reviews` — (auth)

### Categories
- `GET /api/categories`
- `POST /api/categories` — (admin)

### Orders
- `POST /api/orders` — (auth) place order
- `GET /api/orders/myorders` — (auth) my orders
- `GET /api/orders/:id` — (auth) get single order
- `GET /api/orders` — (admin) all orders
- `PUT /api/orders/:id/status` — (admin) update status
