# Transaction Admin Dashboard

A production-style hybrid admin dashboard built with Next.js (App Router), TypeScript, and Tailwind CSS.

This project simulates a financial transaction management system with authentication, statistics overview, filtering, and pagination.  
Designed with a feature-based architecture to reflect real-world scalable frontend applications.

---

## 🚀 Live Demo

https://transactions-dashboard-three.vercel.app/

---

## 📌 Features

- 🔐 Authentication (Fake JWT flow)
- 🛡 Route Protection (Dashboard guarded)
- 📊 Dynamic Stats Overview
- 📋 Transaction Table
- 🔎 Search & Status Filtering
- 📄 Client-side Pagination (10 per page)
- ⚡ Loading & Empty States
- 🎨 Clean & Responsive Admin UI

---

## 🧠 Architecture Overview

The project follows a **feature-based architecture** to maintain separation of concerns and scalability.

app/ → Routing & Layout structure (App Router)
features/ → Domain logic (auth, transactions)
components/ → Shared UI & layout components
lib/ → Axios instance & utility helpers
data/ → Mock transaction dataset

### Why Feature-Based?

- Clear domain separation
- Scalable as new modules grow
- Keeps UI and business logic isolated
- Reflects production-ready structure

## 🔐 Authentication Flow

- Login form with validation
- Fake JWT generated upon login
- Token stored in `localStorage`
- Axios interceptor attaches token to requests
- Dashboard routes protected via layout guard
- Logout clears session

This simulates a real-world authentication workflow while keeping the project frontend-focused.

## 📊 Transaction System

Each transaction follows this model:

```ts
type Transaction = {
  id: string
  referenceNumber: string
  user: string
  amount: number
  type: "credit" | "debit"
  status: "success" | "pending" | "failed"
  createdAt: string
}
Dashboard Capabilities

Total Revenue calculation

Success Rate calculation

Pending transaction count

Client-side filtering

Paginated table view

🛠 Tech Stack

Next.js 16 (App Router)

TypeScript

Tailwind CSS

Axios

Local API Routes

💡 Future Improvements

Server-side pagination

Real authentication integration

Role-based access control

CSV export functionality

Dark mode support

⚙️ Local Development
npm install
npm run dev

Open http://localhost:3000

📄 Author

Shela Amanda Putri
Frontend Engineer – Jakarta, Indonesia
```
