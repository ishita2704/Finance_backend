# Finance Dashboard API

Backend API for a finance dashboard built using **Node.js, Express, and MongoDB**, with **JWT authentication** and **role-based access control (RBAC)**.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Express Validator

---

## 📌 Features
- User authentication (login + profile)
- Role-based access:
  - **Admin** – manage users + full CRUD on records  
  - **Analyst** – read records + dashboard access  
  - **Viewer** – dashboard access only  
- Financial records management (CRUD with soft delete)
- Dashboard APIs:
  - Summary (income, expenses, balance)
  - Recent transactions
  - Trends (weekly/monthly)
- Pagination & filtering on records
- Input validation & error handling

---

## 🔐 Authentication
Use JWT token in headers:
```
Authorization: Bearer <token>
```

---

## 📂 API Endpoints

### Auth
- `POST /api/auth/login`
- `GET /api/auth/me`

### Users (Admin only)
- `GET /api/users`
- `POST /api/users`
- `PATCH /api/users/:id`
- `DELETE /api/users/:id` (deactivate user)

### Financial Records
- `GET /api/records` (Analyst, Admin)
- `GET /api/records/:id`
- `POST /api/records` (Admin)
- `PATCH /api/records/:id` (Admin)
- `DELETE /api/records/:id` (soft delete)

### Dashboard
- `GET /api/dashboard/summary`
- `GET /api/dashboard/recent`
- `GET /api/dashboard/trends`

---

## 📖 API Documentation
👉 https://documenter.getpostman.com/view/52112964/2sBXiqE8mT#fc25668b-dd54-45a2-b936-8e3b89ab2404

---

## ⚙️ Setup Instructions

```bash
git clone <repo-url>
cd <project-folder>

npm install
npm run dev
```

Create a `.env` file:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
PORT=4000
```

---

## 🧪 Testing
- Use Postman or any API client  
- Login to get JWT token  
- Use token to access protected routes  

---

## 📊 Key Implementation Details
- Soft delete implemented using `deletedAt`
- RBAC middleware for route protection
- Validation using `express-validator`
- Aggregation logic for dashboard data

---

## 🌐 Base URL
```
http://localhost:4000/api
```

---

## 💡 Future Improvements
- Add Swagger/OpenAPI documentation  
- Optimize aggregation queries  
- Add unit and integration tests  