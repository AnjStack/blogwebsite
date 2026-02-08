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

async function addMorePosts() {
  try {
    // Get admin user
    const admin = await User.findOne({ email: 'admin@techblog.com' });
    if (!admin) {
      console.log('Admin user not found');
      return;
    }

    // Get existing categories or create new ones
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

    // Check existing posts
    const existingPosts = await Post.find({});
    console.log(`Currently ${existingPosts.length} posts exist in database`);

    // Add more sample posts without deleting existing ones
    const additionalPosts = [
      {
        title: "Advanced JavaScript Patterns 2024",
        slug: "advanced-javascript-patterns-2024",
        content: "<h2>JavaScript Patterns</h2><p>Explore advanced JavaScript patterns for modern development...</p>",
        excerpt: "Master advanced JavaScript patterns and best practices for 2024.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop",
        tags: ["javascript", "patterns", "advanced"],
        seoTitle: "Advanced JavaScript Patterns 2024",
        seoDescription: "Master advanced JavaScript patterns"
      },
      {
        title: "Cloud Computing with AWS",
        slug: "cloud-computing-aws-guide",
        content: "<h2>AWS Cloud Services</h2><p>Complete guide to AWS cloud computing services...</p>",
        excerpt: "Learn AWS cloud computing from basics to advanced topics.",
        author: admin._id,
        category: techCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
        tags: ["aws", "cloud", "computing"],
        seoTitle: "AWS Cloud Computing Guide",
        seoDescription: "Complete AWS cloud computing guide"
      },
      {
        title: "Mobile App UI Design Trends",
        slug: "mobile-app-ui-design-trends",
        content: "<h2>Mobile UI Trends</h2><p>Latest mobile app UI design trends for 2024...</p>",
        excerpt: "Discover the latest mobile app UI design trends.",
        author: admin._id,
        category: designCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1512941937269-3a7db88b4a71?w=800&h=400&fit=crop",
        tags: ["mobile", "ui", "design", "trends"],
        seoTitle: "Mobile App UI Design Trends",
        seoDescription: "Latest mobile UI design trends"
      },
      {
        title: "Machine Learning for Beginners",
        slug: "machine-learning-beginners-guide",
        content: "<h2>ML Basics</h2><p>Introduction to machine learning for complete beginners...</p>",
        excerpt: "Start your machine learning journey with this comprehensive guide.",
        author: admin._id,
        category: techCategory._id,
        status: "draft",
        featuredImage: "https://images.unsplash.com/photo-1555949962-aa9791381ace?w=800&h=400&fit=crop",
        tags: ["machine learning", "ai", "beginners"],
        seoTitle: "Machine Learning Beginners Guide",
        seoDescription: "Complete ML guide for beginners"
      },
      {
        title: "E-commerce Business Strategy",
        slug: "ecommerce-business-strategy",
        content: "<h2>E-commerce Strategy</h2><p>Build successful e-commerce business strategies...</p>",
        excerpt: "Essential strategies for e-commerce business success.",
        author: admin._id,
        category: businessCategory._id,
        status: "published",
        featuredImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
        tags: ["ecommerce", "business", "strategy"],
        seoTitle: "E-commerce Business Strategy",
        seoDescription: "E-commerce business strategies"
      }
    ];

    // Add posts without deleting existing ones
    const createdPosts = await Post.insertMany(additionalPosts);
    
    const totalPosts = await Post.countDocuments();
    console.log(`Added ${createdPosts.length} more posts successfully!`);
    console.log(`Total posts in database: ${totalPosts}`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error adding posts:', error);
    mongoose.connection.close();
  }
}

addMorePosts();
