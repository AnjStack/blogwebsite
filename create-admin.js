const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

// Connect to MongoDB
mongoose.connect('mongodb+srv://anjali:98765@cluster0.ut2lutd.mongodb.net/blog-website?retryWrites=true&w=majority', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

async function createAdmin() {
  try {
    // Find and update existing admin user
    const existingAdmin = await User.findOne({ username: 'admin' });
    
    if (existingAdmin) {
      // Update the existing admin's email and password
      existingAdmin.email = 'admin@techblog.com';
      existingAdmin.password = 'admin123'; // Will be hashed automatically
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Existing admin user updated successfully!');
    } else {
      // Create new admin user
      const adminUser = new User({
        username: 'admin',
        email: 'admin@techblog.com',
        password: 'admin123',
        role: 'admin'
      });
      
      await adminUser.save();
      console.log('New admin user created successfully!');
    }
    
    console.log('Email: admin@techblog.com');
    console.log('Password: admin123');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error creating admin:', error);
    mongoose.connection.close();
  }
}

createAdmin();
