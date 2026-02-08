const express = require('express');
const db = require('../config/simple-db');
const router = express.Router();

// Generate simple token (in production, use JWT)
const generateToken = (userId) => {
  return 'simple-token-' + userId + '-' + Date.now();
};

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user
    const user = db.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = db.users.find(u => u.email === email || u.username === username);

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email or username already exists'
      });
    }

    // Create new user
    const newUser = {
      _id: 'user' + Date.now(),
      username,
      email,
      password, // In production, hash this
      role: 'user',
      avatar: '',
      bio: '',
      isActive: true,
      createdAt: new Date()
    };

    db.users.push(newUser);

    // Generate token
    const token = generateToken(newUser._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.avatar
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private (simplified)
router.get('/me', (req, res) => {
  // For simplicity, return admin user
  const adminUser = db.users.find(u => u.role === 'admin');
  
  if (adminUser) {
    res.json({
      success: true,
      user: {
        id: adminUser._id,
        username: adminUser.username,
        email: adminUser.email,
        role: adminUser.role,
        avatar: adminUser.avatar,
        bio: adminUser.bio
      }
    });
  } else {
    res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
});

module.exports = router;
