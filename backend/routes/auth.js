const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { ObjectId } = require('mongodb');
const database = require('../config/database');
const { authenticateToken } = require('../middleware/authMiddleware');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Middleware to ensure database connection
const ensureDatabaseConnection = async (req, res, next) => {
    try {
        if (!database.isConnected) {
            await database.connect();
        }
        next();
    } catch (error) {
        res.status(500).json({
            error: 'Database connection failed',
            message: error.message
        });
    }
};

// POST /api/auth/register - User Registration
router.post('/register', ensureDatabaseConnection, async (req, res) => {
    try {
        const { name, age, email, password } = req.body;
        
        // Validation
        if (!name || !age || !email || !password) {
            return res.status(400).json({ 
                error: 'Validation failed',
                message: 'All fields (name, age, email, password) are required' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: 'Validation failed',
                message: 'Please provide a valid email address'
            });
        }

        // Age validation
        if (age < 1 || age > 120) {
            return res.status(400).json({
                error: 'Validation failed',
                message: 'Age must be between 1 and 120'
            });
        }

        // Password validation
        if (password.length < 6) {
            return res.status(400).json({
                error: 'Validation failed',
                message: 'Password must be at least 6 characters long'
            });
        }

        const users = database.getCollection('users');
        
        // Check if user already exists
        const existingUser = await users.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ 
                error: 'User already exists',
                message: 'An account with this email already exists' 
            });
        }

        // Hash password
        const saltRounds = 12;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create user
        const newUser = {
            name: name.trim(),
            age: parseInt(age),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const result = await users.insertOne(newUser);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                userId: result.insertedId.toString(),
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            error: 'Registration failed',
            message: 'An error occurred during registration. Please try again.'
        });
    }
});

// POST /api/auth/login - User Login
router.post('/login', ensureDatabaseConnection, async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validation
        if (!email || !password) {
            return res.status(400).json({ 
                error: 'Validation failed',
                message: 'Email and password are required' 
            });
        }

        const users = database.getCollection('users');
        
        // Find user by email
        const user = await users.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({ 
                error: 'Authentication failed',
                message: 'Invalid email or password' 
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ 
                error: 'Authentication failed',
                message: 'Invalid email or password' 
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id.toString() }, 
            JWT_SECRET, 
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                userId: user._id.toString(),
                name: user.name,
                age: user.age,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            error: 'Login failed',
            message: 'An error occurred during login. Please try again.'
        });
    }
});

// GET /api/auth/profile - Get user profile (protected route)
router.get('/profile', ensureDatabaseConnection, authenticateToken, async (req, res) => {
    try {
        const users = database.getCollection('users');
        const user = await users.findOne(
            { _id: new ObjectId(req.userId) }, 
            { projection: { password: 0 } }
        );
        
        if (!user) {
            return res.status(404).json({ 
                error: 'User not found',
                message: 'User profile not found' 
            });
        }

        res.json({
            success: true,
            data: {
                ...user,
                _id: user._id.toString()
            }
        });

    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({
            error: 'Failed to fetch profile',
            message: 'An error occurred while fetching your profile'
        });
    }
});

module.exports = router;