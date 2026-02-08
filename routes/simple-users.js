const express = require('express');
const db = require('../config/simple-db');
const router = express.Router();

// Simple middleware to extract user from token
const protect = (req, res, next) => {
  // For simplicity, we'll just set the admin user
  const adminUser = db.users.find(u => u.role === 'admin');
  if (adminUser) {
    req.user = adminUser;
    next();
  } else {
    res.status(401).json({
      success: false,
      message: 'Not authorized'
    });
  }
};

// @route   GET /api/users/profile/me
// @desc    Get current user's profile with posts and comments
// @access  Private
router.get('/profile/me', protect, (req, res) => {
  try {
    const user = req.user;
    
    // Get user's posts (mock data)
    const userPosts = db.posts.filter(post => post.author === user._id);
    
    // Get user's comments (mock data)
    const userComments = db.comments.filter(comment => comment.author === user._id);

    res.json({
      success: true,
      user,
      posts: userPosts,
      comments: userComments
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/users/profile/me
// @desc    Update current user's profile
// @access  Private
router.put('/profile/me', protect, (req, res) => {
  try {
    const { username, bio, avatar } = req.body;
    const userIndex = db.users.findIndex(u => u._id === req.user._id);
    
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update user
    if (username) db.users[userIndex].username = username;
    if (bio !== undefined) db.users[userIndex].bio = bio;
    if (avatar !== undefined) db.users[userIndex].avatar = avatar;

    const updatedUser = db.users[userIndex];

    res.json({
      success: true,
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        role: updatedUser.role,
        avatar: updatedUser.avatar,
        bio: updatedUser.bio
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
