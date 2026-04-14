# FreshCart E-Commerce 🛒

A full React e-commerce application built for Route Academy final project.

## 🚀 Tech Stack

- **React 18** with React Router DOM v6
- **Bootstrap 5** for styling
- **Formik + Yup** for form validation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Context API** for state management
- **CSS Modules** per component

## 📁 Project Structure

```
src/
├── assets/
│   └── css/
│       └── global.css          # Global styles
├── components/
│   ├── Layout/                 # App layout (Navbar + Outlet + Footer)
│   ├── Navbar/                 # Navigation bar
│   ├── Footer/                 # Footer
│   ├── Home/                   # Home page with slider + featured products
│   ├── Products/               # All products with search
│   ├── ProductDetails/         # Single product detail page
│   ├── Cart/                   # Shopping cart
│   ├── Checkout/               # Checkout with cash/online payment
│   ├── Payment/                # All orders page
│   ├── Login/                  # Login form
│   ├── Register/               # Register form
│   ├── WishList/               # Wishlist page ⭐ (new)
│   ├── Brands/                 # Brands page ⭐ (new)
│   ├── Categories/             # Categories + Subcategories ⭐ (new)
│   ├── NotFound/               # 404 page
│   └── ProtectedRoute/         # Route guard
├── context/
│   ├── UserContext.jsx         # Auth token state
│   ├── CartContext.jsx         # Cart operations
│   └── WishListContext.jsx     # Wishlist operations
├── App.js                      # Router configuration
└── index.js                    # App entry point
```

## ⚙️ Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

## 🔗 API

Base URL: `https://ecommerce.routemisr.com`

Endpoints used:
- `POST /api/v1/auth/signup` — Register
- `POST /api/v1/auth/signin` — Login
- `GET /api/v1/products` — Get all products
- `GET /api/v1/products/:id` — Get single product
- `GET /api/v1/categories` — Get categories
- `GET /api/v1/categories/:id/subcategories` — Get subcategories
- `GET /api/v1/brands` — Get brands
- `GET/POST/PUT/DELETE /api/v1/cart` — Cart CRUD
- `GET/POST/DELETE /api/v1/wishlist` — Wishlist CRUD
- `POST /api/v1/orders/:cartId` — Cash order
- `POST /api/v1/orders/checkout-session/:cartId` — Online payment
- `GET /api/v1/orders/user/:userId` — User orders

## 📄 Pages

| Page | Route | Protected |
|------|-------|-----------|
| Home | `/home` | ✅ |
| Products | `/products` | ✅ |
| Product Details | `/product/:id` | ✅ |
| Cart | `/cart` | ✅ |
| Checkout | `/checkout` | ✅ |
| My Orders | `/allorders` | ✅ |
| Wishlist | `/wishlist` | ✅ |
| Brands | `/brands` | ✅ |
| Categories | `/categories` | ✅ |
| Login | `/login` | ❌ |
| Register | `/register` | ❌ |

## ✨ Features

- ✅ User Authentication (Register / Login / Logout)
- ✅ Browse all products with search
- ✅ Product details with related products
- ✅ Add/Remove from Cart with quantity control
- ✅ Wishlist management
- ✅ Cash & Online Payment checkout
- ✅ View all orders
- ✅ Browse brands with modal popup
- ✅ Browse categories with subcategories
- ✅ Responsive on all screen sizes
- ✅ Protected routes (requires login)
- ✅ Toast notifications
