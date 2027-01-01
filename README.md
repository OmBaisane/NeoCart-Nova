# NeoCart Nova

### A Full-Stack E-Commerce Platform

NeoCart Nova is a production-oriented full-stack eCommerce application built with **Next.js, TypeScript, Express.js, and MongoDB**.

It delivers a complete shopping experience with a responsive storefront, secure authentication, persistent cart, transaction-based checkout, order management, product reviews, and a dedicated admin dashboard.

Built with a focus on practical engineering, secure backend workflows, maintainable architecture, and real-world application development.

**[Live Application](https://neo-cart-nova.vercel.app/) · [GitHub Repository](https://github.com/OmBaisane/NeoCart-Nova)**

---

## Overview

NeoCart Nova brings together customer shopping workflows and administrative operations in one full-stack application.

### Customer Experience

- Responsive storefront with featured products and categories.
- Product discovery with search, filters, sorting, and pagination.
- Product details, image gallery, ratings, and reviews.
- Secure registration, login, and account management.
- Persistent shopping cart with server-side validation.
- Wishlist, recently viewed products, and product comparison.
- Cash on Delivery checkout and order tracking.
- Eligible order cancellation.

### Admin Experience

- Dedicated admin dashboard and analytics.
- Product creation, editing, and inventory management.
- Product activation and deactivation.
- Category management.
- Order listing and status management.
- Customer directory and dashboard statistics.
- CSV export for supported administrative data.

### Additional Experience

- Light and dark themes.
- Responsive layouts across screen sizes.
- Protected customer and admin workflows.
- Structured API validation and error handling.

---

## Tech Stack

| Layer             | Technologies                      |
| ----------------- | --------------------------------- |
| Frontend          | Next.js 16.5.3, React, TypeScript |
| Styling           | Tailwind CSS v4                   |
| UI Icons          | Phosphor Icons                    |
| Data Fetching     | TanStack Query, Axios             |
| Backend           | Node.js, Express.js, TypeScript   |
| Database          | MongoDB, Mongoose                 |
| Validation        | Zod                               |
| Authentication    | JWT, HttpOnly Cookies             |
| Password Security | bcryptjs                          |
| Deployment        | Vercel, Render                    |
| Database Hosting  | MongoDB Atlas                     |

---

## Architecture

NeoCart Nova follows a separated frontend and backend architecture.

```text
             Next.js Frontend
             React + TypeScript
                    |
                    | REST API
                    | HttpOnly Cookies
                    |
             Express Backend
             Node.js + TypeScript
                    |
              Validation
                  Zod
                    |
              Mongoose ODM
                    |
                MongoDB
```

### Key Engineering Decisions

- Separate frontend and backend applications.
- REST API-based communication.
- JWT authentication using HttpOnly cookies rather than localStorage.
- Server-side authorization for protected operations.
- Centralized request validation using Zod.
- Server-side cart and checkout calculations.
- Transaction-based order creation and inventory updates.
- Historical product snapshots in order records.
- Production security measures including restrictive CORS, CSRF protection, Helmet, and rate limiting.

---

## Core Business Logic

The backend enforces important application rules rather than relying on frontend validation alone.

- Product slugs remain unique.
- Prices cannot be negative.
- Discount prices must be lower than original prices.
- Stock values must be non-negative integers.
- Inactive products are unavailable for normal customer purchases.
- Cart and checkout totals are validated server-side.
- Orders preserve product snapshots for historical accuracy.
- Checkout and eligible cancellation workflows use MongoDB transactions.
- Inventory restoration is protected against repeated cancellation processing.
- Order status changes follow defined transition rules.
- Cash on Delivery payment is marked paid when the order is delivered.
- Product deactivation preserves historical order references.

---

## Project Structure

```text
NeoCart-Nova/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── providers/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js compatible with the project dependencies.
- npm.
- MongoDB connection string.
- Required frontend and backend environment variables.

### 1. Clone the Repository

```bash
git clone https://github.com/OmBaisane/NeoCart-Nova.git
cd NeoCart-Nova
```

### 2. Configure and Start the Backend

```bash
cd backend
npm install
```

Configure the backend environment variables using the project's environment example and validation requirements.

Start the development server:

```bash
npm run dev
```

### 3. Configure and Start the Frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Configure the frontend environment variables using the project's environment example and validation requirements.

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

**Important:**

- Run frontend and backend in separate terminals.
- Use the actual environment variable names and required values defined in the project.
- Never commit `.env` files or expose credentials.
- Never use production credentials in local development or automated tests.

---

## Testing & Quality Checks

The project includes automated backend tests and frontend quality checks.

### Backend

```bash
npm test
npm run type-check
npm run build
npm audit
```

Latest recorded verification:

- 16 test files passed.
- 205 tests passed.
- TypeScript type-check passed.
- Production build passed.
- Dependency audit reported zero vulnerabilities.

### Frontend

```bash
npm run lint
npm run build
npm audit
npm audit --omit=dev
```

Latest recorded verification:

- ESLint passed.
- Next.js production build passed.
- TypeScript validation passed during build.
- 21 static pages generated.
- Full and production dependency audits reported zero vulnerabilities.

Automated tests and local verification do not independently establish that every production workflow or real MongoDB transaction has been verified end to end.

---

## Security

Security is considered throughout the application architecture.

- JWT authentication with secure HttpOnly cookies.
- Role-based access control for administrative operations.
- Password hashing using bcryptjs.
- Server-side validation with Zod.
- Restrictive production CORS configuration.
- CSRF protection and security headers.
- Rate limiting for API protection.
- Server-side price, stock, and order validation.
- Environment-based secrets management.

---

## Deployment

| Component | Platform      |
| --------- | ------------- |
| Frontend  | Vercel        |
| Backend   | Render        |
| Database  | MongoDB Atlas |

**Live Application:**
https://neo-cart-nova.vercel.app/

**Backend API:**
https://neocart-nova-backend.onrender.com

Production environment variables are configured through the respective hosting dashboards.

---

## Release Status

**NeoCart Nova V1.1 — Deployed**

The V1.1 release includes the core customer and admin workflows, additional shopping features, dashboard improvements, security hardening, and dependency updates.

### Completed

- Engineering audit and cleanup.
- Phosphor Icons migration.
- Frontend and backend dependency security updates.
- Backend automated tests and type-check.
- Frontend lint and production build.
- Local frontend and backend verification.
- Mobile navigation and category rendering verification.
- Documentation and repository cleanup.

### Verification Notes

The documented automated checks have passed. Local development workflows have also been checked.

A complete consolidated production customer journey, admin journey, and production security smoke-test sign-off should only be claimed after those workflows have been independently verified.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

**NeoCart Nova** — Built with a focus on full-stack engineering, secure workflows, and practical application development.
