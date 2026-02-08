# ABCDE Ventures Assignment – Shopping Cart App

E-commerce flow: **User Creation → Authentication → Cart Management → Order Placement**, with **single-device session** (one active token per user).

---

## Requirements Checklist (Reference Document)

### Objective
- [x] User Creation → Authentication → Cart Management → Order Placement

### Single-Device Session
- [x] **Storage**: JWT stored in `users` collection on login
- [x] **Prevention**: Login blocked if token exists; frontend shows popup: *"You cannot login on another device."*
- [x] **Cleanup**: Token removed from DB on logout

### Backend (Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, CORS)
- [x] POST /api/users – Create user
- [x] POST /api/users/login – Login; store token in User; block if token exists (403)
- [x] POST /api/users/logout – Clear token in User (auth required)
- [x] GET /api/items – List items
- [x] POST /api/carts – Add item to user’s cart (auth required)
- [x] POST /api/orders – Convert cart to order (auth required)
- [x] Auth middleware: verify JWT and match token in user record

### Frontend (React + Vite, Tailwind CSS, Lucide React, Axios)
- [x] Login screen; 403 → popup *"You cannot login on another device."*
- [x] JWT stored in localStorage
- [x] Item grid; click item → POST /carts with item ID and token
- [x] Cart button (pending items); Order History button
- [x] Checkout → POST /api/orders, clear cart, success notification

---

## Tech Stack

| Layer    | Technologies |
|----------|--------------|
| Backend  | Node.js, Express, MongoDB, Mongoose, jsonwebtoken, bcryptjs, cors, dotenv |
| Frontend | React (Vite), Tailwind CSS, Lucide React, Axios |

---

## How to Run (For Assessment)

### Prerequisites
- **Node.js** (v16+)
- **MongoDB** – either running locally **or** use [MongoDB Atlas](https://cloud.mongodb.com) (free cloud)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm start
```

- Backend: **http://localhost:5000**
- You should see: `MongoDB connected` and `Server running on port 5000`

### 2. Frontend (separate terminal)

```bash
cd frontend
npm install
npm run dev
```

- Frontend: **http://localhost:3000**
- Vite proxies `/api` to `http://localhost:5000`

### 3. Use the app
1. Open **http://localhost:3000**
2. Register (Create account) or Login
3. Add items to cart from the grid
4. Open **Cart** → Checkout
5. See **Order History** for completed orders
6. Logout clears session; login again (same or different device) works after logout

---

## Run Both Together (optional)

From project root:

```bash
npm install
npm run install:all
npm run dev
```

Starts backend (5000) and frontend (3000). If port 3000 or 5000 is in use, see **Troubleshooting** below.

---

## Troubleshooting

**Port 5000 already in use (EADDRINUSE)**  
- Set `PORT=5001` in `backend/.env`  
- In `frontend/vite.config.js`, set proxy target to `http://localhost:5001`  
- Start backend; then start frontend  

**MongoDB connection error (ECONNREFUSED 127.0.0.1:27017)**  
- **Option A – Local:** Install [MongoDB](https://www.mongodb.com/try/download/community) and start it (e.g. run `mongod` or start the MongoDB service).  
- **Option B – Atlas (no install):** Go to [cloud.mongodb.com](https://cloud.mongodb.com) → create free cluster → Database Access → create user → Network Access → allow your IP → Connect → copy connection string. In `backend/.env` set `MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster....mongodb.net/shopping-cart` (replace USER, PASSWORD, and use your actual URL).

**“Cannot reach server” on Login/Register**  
- Backend must be running on the port the frontend proxies to (default 5000)

---

## Project Structure

```
├── backend/
│   ├── models/
│   │   ├── User.js    (username, password, token)
│   │   ├── Item.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── middleware/
│   │   └── auth.js    (JWT + DB token match)
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── seed.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── CartView.jsx
│   │   │   └── OrderHistory.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
└── README.md
```

---

## API Summary

| Method | Endpoint           | Auth | Description                    |
|--------|--------------------|------|--------------------------------|
| POST   | /api/users         | No   | Create user                    |
| POST   | /api/users/login   | No   | Login (403 if already logged in) |
| POST   | /api/users/logout  | Yes  | Clear token                    |
| GET    | /api/items         | No   | List items                     |
| POST   | /api/carts         | Yes  | Add item to cart               |
| GET    | /api/carts         | Yes  | Get current cart               |
| POST   | /api/orders        | Yes  | Create order from cart         |
| GET    | /api/orders        | Yes  | List user’s orders             |

Auth: send header `Authorization: Bearer <token>`.
