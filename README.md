# 🛍️ StyleYOU

A full-stack fashion e-commerce web app built with **Next.js**, **TypeScript**, **Firebase Authentication**, **Firestore**, and **shadcn/ui**. StyleYOU lets customers browse a curated clothing catalog, search/filter/sort products, and lets authenticated users add and manage listings — all backed by real, persistent data.

**Live site:** https://style-you.vercel.app
**Repository:** https://github.com/Deya824/StyleYOU

---

## 🚀 Features

### Authentication
- Firebase Authentication (Email & Password + Google Sign-In)
- Registration with validation and error handling
- Demo login button (auto-fills test credentials)
- Global auth state via React Context (`AuthProvider` / `useAuth`)
- Protected routes for Add Product and Manage Products
- Logout

### Product Catalog
- Real-time product data stored in Firestore
- Full product listing with **search**, **category filter**, **price filter**, **sort** (price low–high, high–low, rating), and **pagination**
- Featured products section on the homepage
- Product details page (publicly accessible), including image, category, rating, price, stock, and description
- Skeleton loaders while data is fetching

### Product Management (Protected)
- Add Product — real Firestore-backed form (title, category, short/full description, price, stock, image URL)
- Manage Products — table view with View and Delete actions for every product

### Pages
- Home (Hero, Featured Products, Features, Lookbook, FAQ, Statistics, Testimonials, Newsletter)
- Products (search/filter/sort/pagination)
- Product Details
- About
- Blog
- Login / Sign Up

### UI
- Fully responsive (mobile, tablet, desktop)
- Custom pink/champagne theme built on CSS variables (light + dark mode tokens)
- Built with shadcn/ui components (on `@base-ui/react`, not Radix)
- Lucide icons
- Tailwind CSS 4

---

## 🛠 Tech Stack

**Frontend**
- Next.js (App Router)
- React
- TypeScript (strict mode)

**Styling**
- Tailwind CSS 4
- shadcn/ui (`@base-ui/react`)
- Lucide React

**Backend / Data**
- Firebase Authentication
- Cloud Firestore (product storage, real-time CRUD)

**State Management**
- React Context API + component-level state (hooks)

**Deployment**
- Vercel

---

## 📁 Project Structure

```text
src
│
├── app
│   ├── login
│   ├── signup
│   ├── about
│   ├── blog
│   ├── products
│   │   ├── [id]
│   │   ├── create
│   │   └── manage
│   └── layout.tsx
│
├── components
│   ├── auth          # ProtectedRoute
│   ├── forms          # LoginForm, SignupForm, AddProductForm
│   ├── pages/home      # HeroSection, ProductsSection, FeaturesSection, etc.
│   ├── shared          # Header, Footer
│   └── ui              # shadcn/ui components
│
├── data
│   └── productsData.ts # seed/sample product data
│
├── firebase
│   ├── firebase.config.ts
│   └── products.ts      # Firestore CRUD helpers
│
├── hooks
│   └── useAuth.ts
│
├── providers
│   └── AuthProvider.tsx
│
└── types
    └── product.ts, auth.ts, user.ts
```

---

## 🔐 Authentication

Implemented using Firebase Authentication with email/password and Google sign-in. Auth state is available app-wide via `AuthProvider` and the `useAuth()` hook. Successful login/registration redirects to the homepage; errors are surfaced inline on the form.

## 🔒 Protected Routes

The following require authentication (unauthenticated users are redirected to `/login`):
- Add Product (`/products/create`)
- Manage Products (`/products/manage`)

Product details and the full product listing are intentionally public.

## 🗄️ Data Layer

Products are stored in Firestore under the `products` collection. `src/firebase/products.ts` exposes:
- `getAllProducts()` / `getAllProductsMerged()` — fetch real + sample catalog
- `getProductById()` / `getProductByIdAny()` — fetch a single product
- `addProduct()` — create
- `deleteProduct()` — delete a real product
- `hideSampleProduct()` — soft-hides a sample/seed product (tracked in the `meta` collection) so seed data can be "deleted" without editing source code

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Values come from Firebase Console → Project Settings → Your apps → Web app config.

## 🔥 Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /meta/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 📥 Installation

```bash
git clone https://github.com/Deya824/StyleYOU.git
cd StyleYOU
npm install
cp env.example .env.local   # then fill in your Firebase config
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| User | demo@styleyou.com | Demo@1234 |

*(Add a separate admin row here only if your app has distinct admin permissions — otherwise the same account can be listed for both.)*

---

## 📚 Built With

This project was built as a full-stack TypeScript assignment demonstrating:
- Next.js App Router architecture
- Strict TypeScript
- Firebase Authentication & Firestore integration
- Protected routing
- Real CRUD operations (create, read, delete) on live data
- Search, filtering, sorting, and pagination
- Responsive, consistent UI built on a reusable component system

---

## 📄 License

Built for educational purposes as part of a TypeScript full-stack assignment.