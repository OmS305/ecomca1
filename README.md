# StyleStock PRO - B2B Fashion Wholesale Marketplace

Modern minimal full-stack MERN application for verified retailer registration and personalized onboarding.

## Project Structure

```
stylestock-pro/
├── frontend/          # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── backend/           # Express + MongoDB
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── authController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── gstVerificationMiddleware.js
    ├── models/
    │   ├── User.js
    │   └── Product.js
    ├── routes/
    │   └── authRoutes.js
    ├── .env.example
    ├── package.json
    └── server.js
```

## Features

### Frontend
- Modern minimal UI with Tailwind CSS
- Soft neutral color palette (beige, white, muted gray, gold accents)
- Registration with GST verification
- JWT authentication
- Personalized buyer dashboard
- Region-based product recommendations
- Responsive design

### Backend
- RESTful API with Express
- MongoDB with Mongoose
- JWT authentication
- bcrypt password hashing
- GST format validation
- Role-based access control
- Region-based product filtering

## Setup Instructions

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Update .env with your MongoDB URI and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stylestock-pro
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open browser at http://localhost:3000

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new business
- POST `/api/auth/login` - Login user
- GET `/api/auth/dashboard` - Get personalized dashboard (protected)

## User Roles
- buyer (default)
- vendor
- admin

## GST Validation
GST format: `22AAAAA0000A1Z5`
- 2 digits: State code
- 5 letters: PAN characters
- 4 digits: Entity number
- 1 letter: Alphabet
- 1 alphanumeric: Check code
- Z: Default
- 1 alphanumeric: Check digit

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt

## Design Features
- Minimal whitespace-heavy UI
- Rounded cards (rounded-2xl)
- Soft shadows
- Clean typography
- Responsive grid layouts
- Loading animations
- Verification badges
