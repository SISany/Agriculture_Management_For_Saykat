# 🌾 AgriLink - Farm to Consumer Supply Chain Management

An Intelligent Internet-based Supply Chain Management System connecting Farmers directly with Consumers.

## 🚀 Features

- **Farmer Registration & Profiles** - Farmers can register and manage their farm details
- **Product Listing** - Farmers can list their agricultural products with pricing
- **Dashboard Analytics** - Visual charts and statistics for farmers
- **Real-time Chat** - Direct communication between farmers and consumers
- **Search & Filter** - Find products by category, organic status, and search terms

## 🛠 Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose
- Socket.IO for real-time chat
- JWT Authentication

**Frontend:**
- React.js with React Router
- Chart.js for analytics
- Socket.IO Client

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or Atlas URI)
- npm or yarn

## 🔧 Installation

### 1. Backend Setup

```bash
cd server
npm install
```

### 2. Frontend Setup

```bash
cd client
npm install
```

### 3. Environment Variables

Create `.env` file in `server/` directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/agrilink
JWT_SECRET=your_secret_key_here
```

### 4. Start the Application

**Start Backend (Terminal 1):**
```bash
cd server
npm run dev
```

**Start Frontend (Terminal 2):**
```bash
cd client
npm start
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📁 Project Structure

```
agrilink/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── chatController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── product.js
│   │   └── chat.js
│   ├── index.js
│   └── package.json
└── client/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   └── Navbar.js
        ├── context/
        │   └── AuthContext.js
        ├── pages/
        │   ├── Home.js
        │   ├── Login.js
        │   ├── Register.js
        │   ├── Products.js
        │   ├── FarmerDashboard.js
        │   ├── FarmerProfile.js
        │   └── Chat.js
        ├── services/
        │   └── api.js
        ├── App.js
        ├── App.css
        └── index.js
```

## 👥 User Roles

1. **Consumer** - Browse and purchase products, chat with farmers
2. **Farmer** - List products, manage inventory, view analytics

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (auth)
- `PUT /api/auth/profile` - Update profile (auth)

### Products
- `GET /api/products` - Get all products (with filters)
- `POST /api/products` - Create product (farmer only)
- `GET /api/products/farmer` - Get farmer's products
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/dashboard` - Get dashboard stats

### Chat
- `POST /api/chat/send` - Send message
- `GET /api/chat/conversations` - Get conversations
- `GET /api/chat/:userId` - Get messages with user
- `GET /api/chat/unread` - Get unread count
