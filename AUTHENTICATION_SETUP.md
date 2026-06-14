# Farmer Advisory App - Authentication System

This document describes the complete authentication system implemented for the MERN stack farmer advisory application.

## 🚀 Features Implemented

### Backend Features
- ✅ User registration with bcrypt password hashing
- ✅ User login with JWT token generation
- ✅ JWT authentication middleware
- ✅ Protected routes for user-specific data
- ✅ CORS configuration for frontend communication
- ✅ MongoDB Atlas integration with proper collections

### Frontend Features
- ✅ Beautiful RegisterForm component with validation
- ✅ Modern LoginForm component with error handling
- ✅ Authentication state management in App.js
- ✅ Dynamic Navbar showing login/logout based on auth state
- ✅ User-specific Dashboard with records management
- ✅ JWT token storage in localStorage
- ✅ Automatic redirects after login/registration

## 📁 File Structure

```
backend/
├── middleware/
│   └── authMiddleware.js          # JWT authentication middleware
├── routes/
│   ├── auth.js                    # Authentication routes (register, login, profile)
│   └── records.js                 # Records routes with authentication
├── config/
│   └── database.js                # MongoDB connection
└── server.js                      # Express server with CORS

src/
├── components/
│   ├── RegisterForm.js            # User registration component
│   ├── RegisterForm.css           # Registration form styles
│   ├── LoginForm.js               # User login component
│   ├── LoginForm.css              # Login form styles
│   ├── Dashboard.js               # User dashboard with records
│   ├── Dashboard.css              # Dashboard styles
│   └── Navbar.js                  # Updated navbar with auth state
├── services/
│   └── authService.js             # API service utilities
└── App.js                         # Main app with auth state management
```

## 🗄️ Database Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  age: Number,
  email: String (unique),
  password: String (hashed with bcrypt),
  createdAt: String,
  updatedAt: String
}
```

### Records Collection
```javascript
{
  _id: ObjectId,
  userId: String (references user._id),
  crop: String,
  plantationDate: String,
  harvestDate: String (optional),
  quantity: Number,
  notes: String (optional),
  createdAt: String,
  updatedAt: String
}
```

## 🔗 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login (returns JWT token)
- `GET /profile` - Get user profile (protected)

### Records Routes (`/api/records`)
- `GET /mine` - Get user's records (protected)
- `POST /` - Create new record (protected)
- `PUT /:id` - Update record (protected, user-specific)
- `DELETE /:id` - Delete record (protected, user-specific)

## 🛠️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
FRONTEND_URL=http://localhost:3000
```

### 3. Start Backend Server
```bash
cd backend
npm run dev
```

### 4. Frontend Setup
```bash
npm install
npm start
```

## 🔐 Authentication Flow

### Registration Flow
1. User fills registration form (name, age, email, password)
2. Frontend sends POST request to `/api/auth/register`
3. Backend validates data and hashes password with bcrypt
4. User is saved to MongoDB `users` collection
5. Success response returned, user redirected to login

### Login Flow
1. User enters email and password
2. Frontend sends POST request to `/api/auth/login`
3. Backend verifies credentials and generates JWT token
4. Token and user data stored in localStorage
5. User redirected to Dashboard

### Protected Route Access
1. Frontend includes JWT token in Authorization header
2. Backend middleware verifies token
3. If valid, user ID extracted and attached to request
4. Route handler processes request with user context

## 🎨 UI Components

### RegisterForm
- Modern gradient design
- Form validation with error messages
- Loading states during submission
- Automatic redirect to login after success

### LoginForm
- Clean, professional design
- Error handling for invalid credentials
- Loading states during authentication
- Automatic redirect to dashboard after login

### Dashboard
- Welcome message with user's name
- Form to add new farming records
- Grid display of existing records
- Real-time updates after adding records

### Navbar
- Shows "Sign Up" and "Sign In" when not authenticated
- Shows user name and "Logout" when authenticated
- Dashboard link appears for authenticated users

## 🔧 Key Features

### Security
- Passwords hashed with bcrypt (12 salt rounds)
- JWT tokens with 7-day expiration
- Protected routes with authentication middleware
- User-specific data access control

### User Experience
- Responsive design for mobile and desktop
- Loading states and error handling
- Automatic form clearing after submission
- Intuitive navigation flow

### Data Management
- Real-time record creation and display
- User-specific data isolation
- Proper error handling and validation
- Clean API response formats

## 🧪 Testing the System

### 1. Registration Test
1. Navigate to the app
2. Click "Sign Up" in navbar
3. Fill registration form with valid data
4. Submit and verify success message
5. Should redirect to login page

### 2. Login Test
1. Use registered credentials to login
2. Verify JWT token is stored in localStorage
3. Should redirect to Dashboard
4. Navbar should show user name and logout button

### 3. Records Test
1. Add a new farming record in Dashboard
2. Verify record appears in the records grid
3. Check that only logged-in user's records are shown
4. Test logout and verify records are no longer accessible

## 🚨 Important Notes

- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:3000`
- CORS is configured to allow frontend-backend communication
- JWT tokens are stored in localStorage (consider httpOnly cookies for production)
- All API calls include proper error handling
- Database connections are properly managed with connection pooling

## 🔄 Next Steps

For production deployment, consider:
- Using httpOnly cookies instead of localStorage for JWT storage
- Implementing refresh token mechanism
- Adding password reset functionality
- Implementing email verification
- Adding rate limiting for authentication endpoints
- Setting up proper logging and monitoring
