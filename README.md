# NeoCart Nova

**A Full-Stack E-Commerce Platform**

NeoCart Nova is a full-stack e-commerce application built to demonstrate practical storefront, administration, product, cart, checkout, and order-management workflows.

It features separate customer and admin experiences, secure authentication, server-side business rules, and transaction-based inventory management.

## 🌐 Live Application

- **Live App:** https://neo-cart-nova.vercel.app/
- **Backend API:** https://neocart-nova-backend.onrender.com
- **GitHub Repository:** https://github.com/OmBaisane/NeoCart-Nova

## ✨ Features

### Customer Storefront

- Responsive storefront and home page.
- Featured products and categories.
- Product catalog and detailed product pages.
- Product image gallery.
- Search, filtering, sorting, and pagination.
- Product ratings and reviews.

### Authentication & Account

- User registration and login.
- Logout and protected routes.
- JWT authentication using HttpOnly cookies.
- Profile and shipping-address management.
- Password management.
- Role-based admin authorization.

### Shopping Cart

- Add, update, and remove cart items.
- Persistent user cart.
- Server-side cart validation.
- Stock and current-price validation.

### Checkout & Order Management

- Cash on Delivery checkout.
- Server-side price and total calculation.
- Inventory validation during checkout.
- Transaction-based order creation.
- Historical product snapshots in orders.
- Order history and order details.
- Eligible order cancellation.
- Inventory restoration after cancellation.
- Order tracking and status updates.

### Product Reviews

- 1–5 star ratings and written reviews.
- Review ownership validation.
- One review per user per product.
- Review editing and deletion.
- Product rating and review-count recalculation.

### Admin Portal

- Admin-only dashboard.
- Product creation and editing.
- Product activation and deactivation.
- Inventory management.
- Category management.
- Order listing and management.
- Order-status updates.
- Customer directory and dashboard statistics.

## 🛠️ Tech Stack

| Layer             | Technologies                                 |
| ----------------- | -------------------------------------------- |
| Frontend          | Next.js 16.4.3 App Router, React, TypeScript |
| Styling & UI      | Tailwind CSS v4, Lucide React                |
| Data Fetching     | TanStack Query, Axios                        |
| Backend           | Node.js, Express, TypeScript                 |
| Database          | MongoDB, Mongoose                            |
| Validation        | Zod                                          |
| Authentication    | JWT, HttpOnly Cookies                        |
| Password Security | bcryptjs                                     |
| Deployment        | Vercel, Render                               |
| Database Hosting  | MongoDB Atlas                                |

## 🏗️ Architecture

```text
             Next.js Frontend
              React + TypeScript
                     |
                     | REST API
                     | Secure HttpOnly Cookies
                     |
                     v
              Express Backend
              TypeScript + Zod
                     |
                     v
               Mongoose ODM
                     |
                     v
                 MongoDB
```

## 📁 Project Structure

```text
NeoCart-Nova/
├── frontend/
│   ├── src/
│   │   ├── app/              # App Router pages, metadata, sitemap and robots
│   │   ├── components/       # Storefront, products, admin dashboard and UI
│   │   ├── context/          # Authentication context
│   │   ├── hooks/            # Shared React hooks
│   │   ├── lib/              # API client
│   │   └── providers/        # Query and theme providers
│   ├── public/               # Favicon and social preview image
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/           # Environment and database configuration
│   │   ├── controllers/      # Request handlers and business workflows
│   │   ├── middleware/       # Authentication, CSRF and error handling
│   │   ├── models/           # Mongoose schemas and models
│   │   ├── routes/           # REST API route definitions
│   │   ├── types/            # Express type extensions
│   │   └── utils/            # Validation, JWT, query safety and seeding
│   └── package.json
│
├── LICENSE
└── README.md
```

_This is a high-level overview. Refer to the repository for the complete source structure._

## ⚙️ Business Rules

- Product slugs are unique.
- Prices cannot be negative; discount prices must be lower than original prices.
- Stock must be a non-negative integer.
- Inactive products are unavailable for normal customer purchases.
- Cart and checkout totals are validated server-side.
- Orders retain product snapshots so historical records do not depend on mutable product data.
- Checkout and cancellation use MongoDB transactions.
- Inventory restoration must not occur repeatedly for the same cancellation.
- Order status changes follow defined transition rules.
- For Cash on Delivery, payment is marked paid when the order is delivered.
- Admin product deletion uses deactivation rather than destructive deletion, preserving historical references.

## 🚀 Getting Started

### Prerequisites

- Node.js compatible with the project dependencies.
- npm.
- MongoDB connection string.
- Environment variables configured separately for frontend and backend.

### 1. Clone the Repository

```bash
git clone https://github.com/OmBaisane/NeoCart-Nova.git
cd NeoCart-Nova
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Configure backend environment variables using the project's environment example and actual validation requirements.

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Configure frontend environment variables using the project's environment example and actual validation requirements.

Start the frontend:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

**Important:**

- Run frontend and backend in separate terminals.
- Use the actual environment variable names and required values from the current project.
- Never commit `.env` files or expose credentials.
- Never use production credentials in local development or automated tests.

## 🧪 Testing & Quality Checks

Run commands from their respective project directories.

### Backend

```bash
npm test
npm run type-check
npm run build
npm audit
```

**Latest recorded verification results:**

- 16 test files passed.
- 205 tests passed.
- TypeScript type-check passed.
- Production build passed.
- Dependency audit: 0 vulnerabilities.

### Frontend

```bash
npm run lint
npm run build
npm audit
npm audit --omit=dev
```

**Latest recorded verification results:**

- ESLint passed.
- Next.js production build passed.
- TypeScript validation passed during build.
- 21 static pages generated.
- Production dependency audit: 0 vulnerabilities.
- Full dependency audit: 15 moderate findings in the development-only ESLint/tooling dependency tree.

A forced breaking downgrade was intentionally avoided. Development-tooling findings are documented rather than hidden.

### Testing Limitations

Passing automated tests, lint, builds, and dependency audits do not establish that every deployed workflow or real MongoDB transaction has been verified end to end.

Mock-based tests should not be interpreted as proof of full production database transaction integration.

## 🔐 Security Considerations

- Keep passwords, JWT secrets, database credentials, and API keys out of source control.
- Use secure HttpOnly cookies for authentication.
- Keep production CORS and cookie settings restrictive.
- Apply server-side validation to user input.
- Protect admin routes using role-based authorization.
- Use separate test databases or isolated environments.
- Never run destructive automated tests against production customer data.
- Keep seed scripts development-only and protected from production execution.

## 🚀 Deployment

| Component | Platform      |
| --------- | ------------- |
| Frontend  | Vercel        |
| Backend   | Render        |
| Database  | MongoDB Atlas |

Configure production environment variables in the respective hosting dashboards. Never commit secrets or private environment files.

## 📌 Project Status

**NeoCart Nova V1.1 — Release Verification**

### Local Verification

- Backend automated tests, type-check, and build passed.
- Backend dependency audit reported zero vulnerabilities.
- Frontend lint and production build passed.
- Frontend production dependency audit reported zero vulnerabilities.
- Frontend full audit reported 15 moderate development-tooling findings.

### Live Verification

The following workflows have been confirmed:

- Admin product edit page loads and product updates work.
- Product details page and product images have been checked.

The remaining customer, admin, security, and production smoke-test workflows still require consolidated live verification.

The README therefore does not claim that the entire production E2E checklist is complete.

## 🔮 Future Scope

Additional features may be considered in a separately scoped release.

The current V1.1 scope should remain stable during final verification. Unrelated features should not be added during release closure.

## 📜 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

**NeoCart Nova** — A full-stack e-commerce project focused on practical engineering, secure workflows, and maintainable implementation.
