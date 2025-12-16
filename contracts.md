# Pothys E-commerce Clone - API Contracts & Implementation Plan

## Overview
Full-stack e-commerce clone of Pothys with Google OAuth authentication via Supabase, product management, cart functionality, and email notifications via Resend API.

## Tech Stack
- **Frontend**: React + TailwindCSS + Shadcn UI
- **Backend**: FastAPI + MongoDB
- **Database**: Supabase (for content management) + MongoDB (for session/cart data)
- **Authentication**: Google OAuth via Supabase
- **Email**: Resend API

---

## API Endpoints

### 1. Authentication Routes (`/api/auth`)

#### `GET /api/auth/google/login`
- Initiates Google OAuth flow via Supabase
- **Response**: Redirects to Google OAuth

#### `GET /api/auth/google/callback`
- Handles OAuth callback from Google
- **Response**: `{ user: {}, token: string, is_admin: boolean }`

#### `GET /api/auth/user`
- Get current authenticated user
- **Response**: `{ user: {}, is_admin: boolean }`

#### `POST /api/auth/logout`
- Logout user
- **Response**: `{ message: "Logged out successfully" }`

---

### 2. Product Routes (`/api/products`)

#### `GET /api/products`
- Get all products
- **Query Params**: `category`, `limit`, `skip`
- **Response**: `{ products: [], total: number }`

#### `GET /api/products/:id`
- Get single product by ID
- **Response**: `{ product: {} }`

#### `POST /api/products` (Admin only)
- Create new product
- **Body**: `{ name, price, image, category, description, rating, reviews }`
- **Response**: `{ product: {} }`

#### `PUT /api/products/:id` (Admin only)
- Update product
- **Body**: Partial product object
- **Response**: `{ product: {} }`

#### `DELETE /api/products/:id` (Admin only)
- Delete product
- **Response**: `{ message: "Product deleted" }`

---

### 3. Category Routes (`/api/categories`)

#### `GET /api/categories`
- Get all categories
- **Response**: `{ categories: [] }`

#### `POST /api/categories` (Admin only)
- Create category
- **Body**: `{ name, slug, image }`
- **Response**: `{ category: {} }`

#### `PUT /api/categories/:id` (Admin only)
- Update category
- **Response**: `{ category: {} }`

---

### 4. Banner Routes (`/api/banners`)

#### `GET /api/banners`
- Get all hero banners
- **Response**: `{ banners: [] }`

#### `POST /api/banners` (Admin only)
- Create banner
- **Body**: `{ image, title, subtitle, link }`
- **Response**: `{ banner: {} }`

---

### 5. Order Routes (`/api/orders`)

#### `POST /api/orders`
- Create order and send email notification
- **Body**: `{ customer: { name, email, phone, address, city, state, pincode, notes }, items: [], total: number }`
- **Response**: `{ order_id: string, message: "Order placed successfully" }`
- **Side Effect**: Sends email to techhub557@gmail.com via Resend

#### `GET /api/orders` (Admin only)
- Get all orders
- **Response**: `{ orders: [] }`

---

## Database Schema

### Supabase Tables

#### `products`
```
id: uuid (primary key)
name: text
price: decimal
image: text (URL)
category: text
description: text
rating: decimal
reviews: integer
created_at: timestamp
updated_at: timestamp
```

#### `categories`
```
id: uuid (primary key)
name: text
slug: text (unique)
image: text (URL)
created_at: timestamp
```

#### `banners`
```
id: uuid (primary key)
image: text (URL)
title: text
subtitle: text
link: text
order: integer
active: boolean
created_at: timestamp
```

#### `admin_users`
```
id: uuid (primary key)
email: text (unique)
google_id: text
is_admin: boolean (default: false)
created_at: timestamp
```

### MongoDB Collections

#### `orders`
```
{
  order_id: string,
  customer: {
    name: string,
    email: string,
    phone: string,
    address: string,
    city: string,
    state: string,
    pincode: string,
    notes: string
  },
  items: [{
    product_id: string,
    name: string,
    price: number,
    quantity: number,
    image: string
  }],
  total: number,
  status: string,
  created_at: datetime
}
```

---

## Frontend Changes Required

### Remove Mock Data Integration
- Replace `mockData.js` imports with API calls to backend
- Update components to fetch from `/api/products`, `/api/categories`, `/api/banners`

### Update Components:
1. **Header.jsx** - Add auth state management
2. **Home.jsx** - Fetch products and banners from API
3. **ProductDetail.jsx** - Fetch product from API
4. **Checkout.jsx** - POST to `/api/orders` instead of console.log
5. **AdminLogin.jsx** - Integrate Google OAuth flow
6. **AdminDashboard.jsx** - Connect to Supabase for CRUD operations

---

## Email Template (Resend)

When order is placed, send HTML email with:
- Order ID
- Customer details
- List of items with images
- Total amount
- Delivery address

---

## Environment Variables

### Backend (.env)
```
MONGO_URL=existing
SUPABASE_URL=https://dutirxhxzuxujlvnfhbm.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
RESEND_API_KEY=re_DKSv3uuJ_2xaYtvNMazmUERq2JXd1SPsT
ADMIN_EMAIL=techhub557@gmail.com
GOOGLE_CLIENT_ID=<to be added>
GOOGLE_CLIENT_SECRET=<to be added>
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=existing
REACT_APP_GOOGLE_CLIENT_ID=<to be added>
```

---

## Implementation Steps

1. ✅ Build frontend with mock data
2. ⏳ Set up Supabase client in backend
3. ⏳ Implement Google OAuth authentication
4. ⏳ Create product/category/banner CRUD endpoints
5. ⏳ Implement order creation with email notification
6. ⏳ Update frontend to use real API endpoints
7. ⏳ Test complete flow
8. ⏳ Deploy

---

## Notes
- Admin access will be restricted to specific Google emails stored in Supabase
- Cart data stored in localStorage on frontend
- Images will be hosted on Supabase Storage or external URLs
- Email notifications sent immediately after order placement
