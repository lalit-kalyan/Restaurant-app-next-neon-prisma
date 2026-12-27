# 🍕 Massimo Restaurant — Full-Stack Food Ordering & Delivery App

A modern, full-stack restaurant and food delivery web application built with **Next.js 13 (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, and **PostgreSQL (Neon / Docker)**. It includes a complete ordering workflow, dual authentication (Mobile + Password & Google OAuth), Stripe checkout, Cloudinary image uploads, and admin product/order management.

---

## 🌟 Key Features

### 🍽️ Customer Experience
- **Interactive Food Catalog:** Browse dishes across 5 categories (*Pizzas, Burgers, Pastas, Drinks, Desserts*).
- **Dynamic Size & Add-on Pricing:** Pick custom sizes and add-ons (*Small, Medium, Large, Extra Cheese, etc.*) with real-time price updates.
- **Persistent Shopping Cart:** Powered by **Zustand** with local storage persistence, quantity controls, and a live badge count.
- **Dual Authentication (NextAuth.js):**
  - 📱 **Phone & Password:** Credential login and registration with `bcryptjs` password hashing.
  - 🌐 **Google OAuth:** One-click social sign-in.
- **💳 Stripe Checkout:** Online card payments using Stripe Elements, PaymentIntents, and webhook confirmation.
- **📦 Order Tracking:** View order history with status updates (*Paid, Preparing, On the way, Delivered*).
- **📞 Contact & Reservations:** Dedicated contact page with inquiry form and operating hours.

### 🛡️ Admin Capabilities
- **Add Products (`/add`):** Create dishes with custom size/add-on options, categories, and Cloudinary image upload (falls back to `/temporary/p1.png` if upload fails).
- **Delete Products:** Remove items directly from the product page.
- **Manage Orders (`/orders`):** View all customer orders and update their delivery status.

### 🎨 Responsive UI
- Sticky navigation bar with responsive breakpoints and mobile drawer menu.
- Promotional countdown timer, hero slider, and featured dishes section.
- Toast notifications via `react-toastify`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | [Next.js 13](https://nextjs.org/) (App Router), [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs/) (with persistence middleware) |
| **Data Fetching** | [React Query](https://tanstack.com/query/latest) (client), Server Components (server) |
| **Database & ORM** | [PostgreSQL](https://www.postgresql.org/) ([Neon](https://neon.tech/) or Docker), [Prisma ORM](https://www.prisma.io/) |
| **Authentication** | [NextAuth.js](https://next-auth.js.org/) (`@next-auth/prisma-adapter`, Credentials + Google OAuth) |
| **Payments** | [Stripe](https://stripe.com/) (PaymentIntents + Webhook) |
| **Media Storage** | [Cloudinary](https://cloudinary.com/) (configured in `next.config.js`) |
| **Local DB** | [Docker](https://www.docker.com/) (`src/docker/docker-compose.yml`) |

---

## 📁 Project Structure

```text
restaurant/
├── prisma/
│   ├── schema.prisma           # Prisma models (Product, Category, Order, User, Account, Session)
│   ├── seed.js                 # Seeds 5 categories and 38 menu items
│   └── migrations/             # Historical migrations (prefer `prisma db push` for fresh DBs)
├── public/
│   ├── temporary/              # Local food images (p1.png–p12.png, m1.png–m3.png)
│   └── *.png, *.jpg            # Icons, logos, and banners
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── (checkout)/
│   │   │   │   ├── confirm/route.ts              # Stripe webhook handler
│   │   │   │   └── create-intent/[orderid]/      # Create Stripe PaymentIntent
│   │   │   ├── auth/
│   │   │   │   ├── [...nextauth]/route.ts        # NextAuth handler
│   │   │   │   └── register/route.ts             # Phone/password signup
│   │   │   ├── categories/route.ts               # List categories
│   │   │   ├── orders/                           # List, create, update orders
│   │   │   ├── products/                         # List, create, get, delete products
│   │   │   └── seed/route.ts                     # HTTP seed endpoint
│   │   ├── add/                # Admin: add new product
│   │   ├── cart/               # Shopping cart
│   │   ├── contact/            # Contact & inquiry page
│   │   ├── login/              # Login page
│   │   ├── menu/               # Categories & category product list
│   │   ├── orders/             # Order history / admin order management
│   │   ├── pay/[id]/           # Stripe payment page
│   │   ├── product/[id]/       # Product details & options
│   │   ├── register/           # Registration page
│   │   ├── success/            # Post-payment confirmation
│   │   ├── layout.tsx          # Root layout & providers
│   │   └── page.tsx            # Home page
│   ├── components/             # Reusable UI components
│   ├── docker/
│   │   └── docker-compose.yml  # Local PostgreSQL container
│   ├── types/                  # Shared TypeScript types
│   └── utils/                  # Prisma client, NextAuth config, Zustand store
└── next.config.js              # Allowed remote image domains (res.cloudinary.com)
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (and npm)
- **PostgreSQL** database — either [Neon](https://neon.tech/) (cloud) or Docker (local)
- **Google OAuth** credentials (for Google sign-in)
- **Stripe** test keys (for checkout)

---

### 2. Install Dependencies

```bash
git clone https://github.com/your-username/restaurant.git
cd restaurant
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the project root (never commit this file):

```env
# PostgreSQL (use the pooled connection string from Neon Console > Connect)
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_URL_INTERNAL="http://localhost:3000"
NEXTAUTH_SECRET="your_strong_random_secret_key"

# Google OAuth
GOOGLE_CLIENT_ID="your_google_client_id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your_google_client_secret"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key"
STRIPE_SECRET_KEY="sk_test_your_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
```

---

### 4. Set Up the Database

#### Option A: Neon (Cloud PostgreSQL)
1. Create a project in the [Neon Console](https://console.neon.tech/).
2. Click **Connect**, copy the pooled PostgreSQL connection string, and set it as `DATABASE_URL` in `.env`.

#### Option B: Local Docker PostgreSQL
```bash
docker compose -f src/docker/docker-compose.yml up -d
```

---

### 5. Push Prisma Schema

Sync `prisma/schema.prisma` with your database:

```bash
npx prisma db push
```

> **Important:** Use `npx prisma db push` (instead of `prisma migrate deploy`) on a fresh database. The older migration files in `prisma/migrations/` do not include the `password` and `phone` fields on the `User` model.

---

### 6. Seed Categories & Products

Populate the database with **5 categories** (`pizzas`, `burgers`, `pastas`, `drinks`, `desserts`) and **38 menu items**:

```bash
npm run seed
```

Or visit `http://localhost:3000/api/seed` while the dev server is running.

---

### 7. Create an Admin User (Required for `/add`)

New users default to `isAdmin: false`. To add/delete products or manage all orders:

1. Register or sign in once through the app (`/register` or `/login`).
2. Promote that user to admin using Prisma Studio:
   ```bash
   npx prisma studio
   ```
   Open the `User` table, set `isAdmin` to `true`, and save.
   *(Or run SQL in Neon SQL Editor: `UPDATE "User" SET "isAdmin" = true WHERE email = 'you@example.com';`)*

---

### 8. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/products` | Featured products, or filter by `?cat=pizzas` | Public |
| `POST` | `/api/products` | Create a new product | Admin |
| `GET` | `/api/products/:id` | Get a single product by ID | Public |
| `DELETE` | `/api/products/:id` | Delete a product by ID | Admin |
| `GET` | `/api/categories` | Fetch all categories | Public |
| `GET` | `/api/orders` | Get current user's orders (all orders for Admin) | Authenticated |
| `POST` | `/api/orders` | Create a new order | Authenticated |
| `PUT` | `/api/orders/:id` | Update order delivery status | Admin |
| `POST` | `/api/auth/register` | Register with phone & password | Public |
| `GET/POST` | `/api/auth/[...nextauth]` | NextAuth authentication routes | Public |
| `POST` | `/api/create-intent/:orderid` | Create Stripe PaymentIntent for an order | Authenticated |
| `POST` | `/api/confirm` | Stripe webhook to mark order as paid | Stripe |
| `GET` | `/api/seed` | Seed categories and 38 products | Development |

---

## 📜 NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the app for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint checks |
| `npm run seed` | Run `prisma/seed.js` to populate categories and products |

---

## 🧰 Troubleshooting

- **Cannot add products (`500 Something went wrong!`):** Make sure categories exist in PostgreSQL (`npm run seed`). `Product.catSlug` has a foreign key referencing `Category.slug`.
- **Redirected from `/add` or `403 You are not authorized!`:** Only users with `isAdmin: true` can access `/add` and `POST /api/products`.
- **`EPERM: operation not permitted, unlink ... query_engine-windows.dll.node`:** On Windows, stop the running `npm run dev` server before running `npx prisma generate`.
- **Cloudinary upload fails:** Check the upload URL and unsigned preset (`restaurant`) in `src/app/add/page.tsx`. If upload fails, the form falls back to `/temporary/p1.png`.

---

## 🛡️ License

This project is open-source and available under the [MIT License](LICENSE).
