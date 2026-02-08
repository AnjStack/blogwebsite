const mongoose = require('mongoose');
const sampleData = require('./sampleData');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/blog-website')
  .then(() => {
    console.log('Connected to MongoDB');
    sampleData();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
