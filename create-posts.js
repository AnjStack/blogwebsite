const mongoose = require('mongoose');
const Post = require('./models/Post');
const Category = require('./models/Category');
const User = require('./models/User');

// Connect to MongoDB
mongoose.connect('mongodb+srv://anjali:98765@cluster0.ut2lutd.mongodb.net/blog-website?retryWrites=true&w=majority', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

async function createSamplePosts() {
  try {
    // Get admin user
    const admin = await User.findOne({ email: 'admin@techblog.com' });
    if (!admin) {
      console.log('Admin user not found');
      return;
    }

    // Get or create categories
    let techCategory = await Category.findOne({ name: 'Technology' });
    if (!techCategory) {
      techCategory = await Category.create({ name: 'Technology', slug: 'technology', color: '#3b82f6' });
    }

    let designCategory = await Category.findOne({ name: 'Design' });
    if (!designCategory) {
      designCategory = await Category.create({ name: 'Design', slug: 'design', color: '#f59e0b' });
    }

    let businessCategory = await Category.findOne({ name: 'Business' });
    if (!businessCategory) {
      businessCategory = await Category.create({ name: 'Business', slug: 'business', color: '#ef4444' });
    }

    // Sample posts data
    const samplePosts = [
      {
        title: "Getting Started with TypeScript in 2024",
        slug: "getting-started-typescript-2024",
        content: "<h2>TypeScript Introduction</h2><p>TypeScript is a powerful superset of JavaScript that adds static typing...</p>",
        excerpt: "Learn TypeScript fundamentals and best practices for modern web development.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
        tags: ["typescript", "javascript", "web development"],
        seoTitle: "TypeScript Guide 2024",
        seoDescription: "Complete guide to TypeScript for beginners"
      },
      {
        title: "Building Scalable React Applications",
        slug: "building-scalable-react-applications",
        content: "<h2>React Architecture</h2><p>Building scalable React applications requires proper architecture...</p>",
        excerpt: "Best practices for building large-scale React applications with proper architecture.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
        tags: ["react", "architecture", "scalability"],
        seoTitle: "Scalable React Applications",
        seoDescription: "How to build scalable React applications"
      },
      {
        title: "Modern CSS Grid and Flexbox",
        slug: "modern-css-grid-flexbox",
        content: "<h2>CSS Layout Systems</h2><p>CSS Grid and Flexbox are powerful layout systems...</p>",
        excerpt: "Master modern CSS layout techniques with Grid and Flexbox.",
        author: admin._id,
        category: designCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
        tags: ["css", "grid", "flexbox", "layout"],
        seoTitle: "CSS Grid Flexbox Guide",
        seoDescription: "Complete guide to CSS Grid and Flexbox"
      },
      {
        title: "Node.js Performance Optimization",
        slug: "nodejs-performance-optimization",
        content: "<h2>Node.js Performance</h2><p>Optimizing Node.js applications for better performance...</p>",
        excerpt: "Techniques and strategies for optimizing Node.js application performance.",
        author: admin._id,
        category: techCategory._id,
        status: "draft",
        featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbcc31c?w=800&h=400&fit=crop",
        tags: ["nodejs", "performance", "optimization"],
        seoTitle: "Node.js Performance Guide",
        seoDescription: "How to optimize Node.js applications"
      },
      {
        title: "Digital Marketing Strategies",
        slug: "digital-marketing-strategies",
        content: "<h2>Marketing Overview</h2><p>Effective digital marketing strategies for modern businesses...</p>",
        excerpt: "Comprehensive guide to digital marketing strategies for business growth.",
        author: admin._id,
        category: businessCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
        tags: ["marketing", "digital", "strategy"],
        seoTitle: "Digital Marketing Strategies",
        seoDescription: "Complete guide to digital marketing"
      },
      {
        title: "JavaScript ES2024 Features",
        slug: "javascript-es2024-features",
        content: "<h2>Latest JavaScript</h2><p>Exploring the new features in JavaScript ES2024...</p>",
        excerpt: "Discover the latest JavaScript features and how to use them.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop",
        tags: ["javascript", "es2024", "features"],
        seoTitle: "JavaScript ES2024 Features",
        seoDescription: "New JavaScript ES2024 features guide"
      },
      {
        title: "UI/UX Design Principles",
        slug: "ui-ux-design-principles",
        content: "<h2>Design Fundamentals</h2><p>Essential UI/UX design principles for better user experience...</p>",
        excerpt: "Fundamental UI/UX design principles every designer should know.",
        author: admin._id,
        category: designCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1559027857-9469a5f7c7ec?w=800&h=400&fit=crop",
        tags: ["ui", "ux", "design", "principles"],
        seoTitle: "UI UX Design Principles",
        seoDescription: "Essential UI UX design principles"
      },
      {
        title: "MongoDB Best Practices",
        slug: "mongodb-best-practices",
        content: "<h2>Database Optimization</h2><p>Best practices for working with MongoDB in production...</p>",
        excerpt: "MongoDB best practices for production applications.",
        author: admin._id,
        category: techCategory._id,
        status: "draft",
        featuredImage: "https://images.unsplash.com/photo-1544484355-e3c0cae56b68?w=800&h=400&fit=crop",
        tags: ["mongodb", "database", "best-practices"],
        seoTitle: "MongoDB Best Practices",
        seoDescription: "MongoDB production best practices"
      },
      {
        title: "React Native Development",
        slug: "react-native-development",
        content: "<h2>Mobile Development</h2><p>Building mobile apps with React Native...</p>",
        excerpt: "Complete guide to React Native mobile app development.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1512941937269-3a7db88b4a71?w=800&h=400&fit=crop",
        tags: ["react-native", "mobile", "development"],
        seoTitle: "React Native Development Guide",
        seoDescription: "How to develop mobile apps with React Native"
      },
      {
        title: "Business Strategy for Startups",
        slug: "business-strategy-startups",
        content: "<h2>Startup Strategy</h2><p>Essential business strategies for startup success...</p>",
        excerpt: "Key business strategies every startup should implement.",
        author: admin._id,
        category: businessCategory._id,
        status: "archived",
        featuredImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=400&fit=crop",
        tags: ["business", "startup", "strategy"],
        seoTitle: "Startup Business Strategy",
        seoDescription: "Business strategies for startups"
      }
    ];

    // Clear existing posts and create new ones
    await Post.deleteMany({});
    const createdPosts = await Post.insertMany(samplePosts);
    
    console.log(`Created ${createdPosts.length} sample posts successfully!`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error creating posts:', error);
    mongoose.connection.close();
  }
}

createSamplePosts();
