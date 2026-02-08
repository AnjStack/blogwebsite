// Simple in-memory database for testing
let users = [];
let posts = [];
let comments = [];

// Create admin user if not exists
const createAdminUser = () => {
  const existingAdmin = users.find(u => u.email === 'admin@techblog.com');
  if (!existingAdmin) {
    users.push({
      _id: 'admin123',
      username: 'admin',
      email: 'admin@techblog.com',
      password: 'admin123', // In production, this should be hashed
      role: 'admin',
      avatar: '',
      bio: 'Admin user',
      isActive: true,
      createdAt: new Date()
    });
    console.log('Admin user created: admin@techblog.com / admin123');
  }
};

// Initialize with admin user
createAdminUser();

module.exports = {
  users,
  posts,
  comments
};
