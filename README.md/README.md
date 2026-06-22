# 🛍️ Ropa E-Commerce Platform

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce web application with user authentication, product management, cart system, and admin dashboard.

---

## 🚀 Features

### 👤 User Features
- User registration & login
- Browse products
- Product details page
- Add to cart / remove from cart
- Checkout system
- Order history

### 🛠️ Admin Features
- Admin dashboard
- Add / edit / delete products
- Manage orders
- Manage users
- View analytics (orders, revenue, users)

### 🔐 Authentication
- JWT-based authentication
- Role-based access (User / Admin)

---

## 🏗️ Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Redux Toolkit
- CSS

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer / Cloudinary (image upload)

---

## 📁 Project Structure

Ropa-Ecom/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── admin/
│   │   ├── redux/
│   │   └── App.js
│
├── package.json
└── README.md

---

## ⚙️ Setup Instructions

### 1. Clone Repository
git clone https://github.com/your-username/ropa-ecom.git
cd ropa-ecom

---

### 2. Backend Setup
cd backend
npm install

Create `.env` file:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run backend:
npm start

---

### 3. Frontend Setup
cd frontend
npm install
npm start

---

## 🌐 Environment Variables

Backend `.env`:

PORT
MONGO_URI
JWT_SECRET
CLOUDINARY_API_KEY (if used)

---

## 📦 API Routes

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/users (admin)

### Products
- GET /api/products
- POST /api/products (admin)
- PUT /api/products/:id (admin)
- DELETE /api/products/:id (admin)

### Orders
- GET /api/orders
- PUT /api/orders/:id/status

---

## 👨‍💻 Author

Rahul Sangwan

---

## ⚠️ Important Notes

- Do NOT push `.env` file
- Do NOT push `node_modules`
- Ignore `.agents` folder (VS Code generated)
- Ensure MongoDB is connected

---

## 📌 Future Improvements

- Razorpay payment integration
- Product search & filtering
- Pagination
- Email notifications
- Deployment on Render + Vercel