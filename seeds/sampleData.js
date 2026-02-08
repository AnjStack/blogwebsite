const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const Category = require('../models/Category');
const Comment = require('../models/Comment');
const bcrypt = require('bcryptjs');

const sampleData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});

    // Create sample users
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@blogspace.com',
      password: await bcrypt.hash('admin123', 12),
      role: 'admin',
      bio: 'Platform administrator and tech enthusiast',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4354c?w=150&h=150&fit=crop&crop=face'
    });

    const authorUser = await User.create({
      username: 'sarahjohnson',
      email: 'sarah@blogspace.com',
      password: await bcrypt.hash('password123', 12),
      role: 'user',
      bio: 'Full-stack developer and technical writer. Passionate about React, Node.js, and modern web technologies.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=150&h=150&fit=crop&crop=face'
    });

    const techWriter = await User.create({
      username: 'mikechen',
      email: 'mike@blogspace.com',
      password: await bcrypt.hash('password123', 12),
      role: 'user',
      bio: 'DevOps engineer and cloud architecture specialist. Love sharing insights about scalability and performance.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    });

    const designerUser = await User.create({
      username: 'emilydavis',
      email: 'emily@blogspace.com',
      password: await bcrypt.hash('password123', 12),
      role: 'user',
      bio: 'UI/UX designer with a passion for creating beautiful and functional user interfaces.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    });

    // Create categories
    const techCategory = await Category.create({
      name: 'Technology',
      slug: 'technology',
      description: 'Latest in tech trends, programming, and software development',
      color: '#3b82f6'
    });

    const designCategory = await Category.create({
      name: 'Design',
      slug: 'design',
      description: 'UI/UX design, visual arts, and creative inspiration',
      color: '#ec4899'
    });

    const businessCategory = await Category.create({
      name: 'Business',
      slug: 'business',
      description: 'Entrepreneurship, startups, and business strategies',
      color: '#10b981'
    });

    const lifestyleCategory = await Category.create({
      name: 'Lifestyle',
      slug: 'lifestyle',
      description: 'Personal development, wellness, and life hacks',
      color: '#f59e0b'
    });

    // Create sample posts
    const posts = [
      {
        title: 'Getting Started with React 18: New Features and Best Practices',
        slug: 'getting-started-with-react-18',
        content: `
<h2>Introduction to React 18</h2>
<p>React 18 brings exciting new features that improve performance and developer experience. In this comprehensive guide, we'll explore the most important changes and how to leverage them in your applications.</p>

<h3>Key Features in React 18</h3>
<p>The latest version introduces several groundbreaking features:</p>
<ul>
<li><strong>Concurrent Rendering</strong> - Better user experience with interruptible rendering</li>
<li><strong>Automatic Batching</strong> - Improved performance by batching state updates</li>
<li><strong>Transitions</strong> - Mark non-urgent updates for better UX</li>
<li><strong>Suspense on the Server</strong> - Improved server-side rendering</li>
</ul>

<h3>Getting Started</h3>
<p>To upgrade to React 18, simply update your dependencies:</p>
<pre><code>npm install react@18 react-dom@18</code></pre>

<h3>Concurrent Features</h3>
<p>React 18 introduces concurrent rendering, which allows React to prepare multiple versions of the UI simultaneously. This means smoother interactions and better user experience.</p>

<p>The new <code>startTransition</code> API helps you mark updates that are not urgent:</p>
<pre><code>import { startTransition } from 'react';

// Urgent update
setInputValue(input);

// Mark update as non-urgent
startTransition(() => {
  setSearchQuery(input);
});</code></pre>

<h3>Automatic Batching</h3>
<p>Previously, React only batched updates during React events. Now, automatic batching works for promises, timeouts, and native event handlers as well.</p>

<h3>Conclusion</h3>
<p>React 18 represents a significant step forward for the React ecosystem. The new features provide better performance and developer experience while maintaining backward compatibility.</p>
        `,
        excerpt: 'Explore the exciting new features in React 18 including concurrent rendering, automatic batching, and transitions. Learn how to upgrade your applications.',
        author: authorUser._id,
        category: techCategory._id,
        tags: ['react', 'javascript', 'web development', 'frontend'],
        featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        status: 'published',
        isFeatured: true,
        seoTitle: 'React 18 Guide: New Features and Best Practices',
        seoDescription: 'Complete guide to React 18 features including concurrent rendering, automatic batching, and transitions with code examples.'
      },
      {
        title: 'The Future of Web Development: Trends to Watch in 2024',
        slug: 'future-of-web-development-2024',
        content: `
<h2>Web Development Evolution</h2>
<p>The web development landscape is constantly evolving. As we move through 2024, several key trends are shaping how we build and experience the web.</p>

<h3>AI-Powered Development</h3>
<p>Artificial intelligence is revolutionizing how we write code. Tools like GitHub Copilot and ChatGPT are becoming essential companions for developers, helping with code completion, debugging, and even entire application generation.</p>

<h3>JAMstack Architecture</h3>
<p>The JAMstack (JavaScript, APIs, Markup) approach continues to gain popularity. This architecture offers better performance, security, and scalability compared to traditional monolithic applications.</p>

<h3>WebAssembly Growth</h3>
<p>WebAssembly is enabling high-performance applications to run in the browser. Languages like Rust and C++ can now be compiled to run at near-native speeds on the web.</p>

<h3>Progressive Web Apps</h3>
<p>PWAs are becoming the standard for mobile web applications. They offer native-like experiences with offline capabilities, push notifications, and app-like interfaces.</p>

<h3>Edge Computing</h3>
<p>Edge computing is bringing computation closer to users, reducing latency and improving performance. CDNs are evolving from simple content delivery to full-fledged edge computing platforms.</p>

<h3>Conclusion</h3>
<p>Staying updated with these trends is crucial for modern web developers. The future is exciting, with more powerful tools and better user experiences on the horizon.</p>
        `,
        excerpt: 'Discover the key web development trends for 2024 including AI-powered development, JAMstack, WebAssembly, and progressive web apps.',
        author: techWriter._id,
        category: techCategory._id,
        tags: ['web development', 'trends', 'AI', 'JAMstack'],
        featuredImage: 'https://images.unsplash.com/photo-1462645734625-90d972d27b0c?w=800&h=400&fit=crop',
        status: 'published',
        isFeatured: true,
        seoTitle: 'Web Development Trends 2024',
        seoDescription: 'Explore the latest web development trends including AI, JAMstack, WebAssembly, and progressive web apps.'
      },
      {
        title: 'Modern UI Design Principles: Creating Beautiful Interfaces',
        slug: 'modern-ui-design-principles',
        content: `
<h2>The Art of Interface Design</h2>
<p>Creating beautiful and functional user interfaces requires a deep understanding of design principles. In this article, we'll explore the key concepts that make modern UI design successful.</p>

<h3>Visual Hierarchy</h3>
<p>Visual hierarchy guides users through your interface naturally. Use size, color, and spacing to create clear focal points and guide attention to important elements.</p>

<h3>Consistency and Standards</h3>
<p>Maintain consistency across your design. Use the same colors, typography, and spacing patterns throughout your application to create a cohesive experience.</p>

<h3>Color Psychology</h3>
<p>Colors evoke emotions and convey meaning. Choose a color palette that aligns with your brand and creates the right emotional response from users.</p>

<h3>Typography Matters</h3>
<p>Good typography improves readability and user experience. Choose fonts that are legible and create a clear hierarchy with different font sizes and weights.</p>

<h3>Responsive Design</h3>
<p>Your interface must work seamlessly across all devices. Use flexible layouts and adaptive design patterns to ensure a great experience on any screen size.</p>

<h3>Micro-interactions</h3>
<p>Small animations and transitions make your interface feel alive and responsive. Use them to provide feedback and guide users through interactions.</p>

<h3>Conclusion</h3>
<p>Great UI design combines aesthetics with functionality. Focus on creating interfaces that are not only beautiful but also intuitive and efficient to use.</p>
        `,
        excerpt: 'Learn essential UI design principles including visual hierarchy, color psychology, typography, and responsive design for creating beautiful interfaces.',
        author: designerUser._id,
        category: designCategory._id,
        tags: ['UI design', 'UX', 'visual design', 'interface'],
        featuredImage: 'https://images.unsplash.com/photo-1555949962-aa9791381ace?w=800&h=400&fit=crop',
        status: 'published',
        isFeatured: false,
        seoTitle: 'Modern UI Design Principles Guide',
        seoDescription: 'Complete guide to UI design principles including visual hierarchy, color psychology, typography, and responsive design.'
      },
      {
        title: 'Building Scalable Applications: Microservices Architecture',
        slug: 'building-scalable-microservices',
        content: `
<h2>The Rise of Microservices</h2>
<p>Microservices architecture has revolutionized how we build and deploy applications. This approach offers numerous benefits for scalability, maintainability, and team productivity.</p>

<h3>What Are Microservices?</h3>
<p>Microservices are an architectural style that structures an application as a collection of loosely coupled services. Each service is self-contained and implements a specific business capability.</p>

<h3>Benefits of Microservices</h3>
<ul>
<li><strong>Scalability</strong> - Scale individual services independently</li>
<li><strong>Flexibility</strong> - Use different technologies for different services</li>
<li><strong>Resilience</strong> - Failure in one service doesn't bring down the entire system</li>
<li><strong>Team Autonomy</strong> - Teams can work on services independently</li>
</ul>

<h3>Challenges to Consider</h3>
<p>While microservices offer many benefits, they also introduce complexity:</p>
<ul>
<li>Service discovery and communication</li>
<li>Data consistency across services</li>
<li>Monitoring and debugging distributed systems</li>
<li>Increased operational overhead</li>
</ul>

<h3>Best Practices</h3>
<p>When implementing microservices, follow these best practices:</p>
<ul>
<li>Keep services small and focused</li>
<li>Design for failure</li>
<li>Implement proper API versioning</li>
<li>Use containerization for deployment</li>
<li>Implement comprehensive monitoring</li>
</ul>

<h3>Conclusion</h3>
<p>Microservices architecture can significantly improve your application's scalability and maintainability. However, it's important to carefully consider whether it's the right approach for your specific needs.</p>
        `,
        excerpt: 'Explore microservices architecture, its benefits, challenges, and best practices for building scalable and maintainable applications.',
        author: techWriter._id,
        category: businessCategory._id,
        tags: ['microservices', 'architecture', 'scalability', 'devops'],
        featuredImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        status: 'published',
        isFeatured: false,
        seoTitle: 'Microservices Architecture Guide',
        seoDescription: 'Complete guide to microservices architecture including benefits, challenges, and best practices for scalable applications.'
      },
      {
        title: 'The Productivity Mindset: Habits of Successful Developers',
        slug: 'productivity-mindset-developers',
        content: `
<h2>Cultivating Developer Productivity</h2>
<p>Being a productive developer isn't just about writing code fast—it's about working smart and maintaining sustainable habits. Let's explore the mindset and practices that separate good developers from great ones.</p>

<h3>Deep Work Sessions</h3>
<p>The most productive developers work in focused, uninterrupted blocks. Eliminate distractions and dedicate specific times for deep work. Use techniques like the Pomodoro method to maintain focus.</p>

<h3>Continuous Learning</h3>
<p>The tech landscape changes rapidly. Successful developers dedicate time to learning new technologies and improving their skills. Set aside regular time for reading, tutorials, and side projects.</p>

<h3>Code Quality Over Quantity</h3>
<p>Writing clean, maintainable code is more important than writing lots of code. Take time to refactor, write tests, and follow best practices. Your future self will thank you.</p>

<h3>Health and Well-being</h3>
<p>Physical and mental health directly impact productivity. Get enough sleep, exercise regularly, and take breaks. Your brain works best when you're healthy and well-rested.</p>

<h3>Effective Communication</h3>
<p>Technical skills are important, but communication skills are equally valuable. Learn to explain complex concepts clearly, write good documentation, and collaborate effectively with teams.</p>

<h3>Tool Mastery</h3>
<p>Master your tools. Whether it's your IDE, terminal, or debugging tools, knowing them well can significantly boost your productivity.</p>

<h3>Conclusion</h3>
<p>Productivity is a skill that can be developed. Focus on building sustainable habits, maintaining your health, and continuously improving your craft.</p>
        `,
        excerpt: 'Discover the habits and mindset that make developers more productive, including deep work, continuous learning, and maintaining work-life balance.',
        author: authorUser._id,
        category: lifestyleCategory._id,
        tags: ['productivity', 'habits', 'mindset', 'career'],
        featuredImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop',
        status: 'published',
        isFeatured: false,
        seoTitle: 'Productivity Tips for Developers',
        seoDescription: 'Essential habits and mindset for developer productivity including deep work, learning, and work-life balance.'
      }
    ];

    const createdPosts = await Post.insertMany(posts);

    // Create sample comments
    const comments = [
      {
        content: 'Great article! The explanation of React 18 features is very clear and helpful. I especially appreciate the code examples.',
        author: authorUser._id,
        post: createdPosts[0]._id
      },
      {
        content: 'This is exactly what I was looking for! The automatic batching feature sounds amazing. Can\'t wait to try it in my projects.',
        author: techWriter._id,
        post: createdPosts[0]._id
      },
      {
        content: 'Excellent overview of web development trends. I\'ve been particularly interested in WebAssembly and its potential.',
        author: designerUser._id,
        post: createdPosts[1]._id
      },
      {
        content: 'The UI design principles mentioned here are fundamental. I\'d love to see a follow-up article on specific tools and frameworks.',
        author: authorUser._id,
        post: createdPosts[2]._id
      },
      {
        content: 'Microservices can be complex, but your explanation makes it approachable. The best practices section is particularly useful.',
        author: techWriter._id,
        post: createdPosts[3]._id
      }
    ];

    await Comment.insertMany(comments);

    // Update category post counts
    await Category.findByIdAndUpdate(techCategory._id, { postCount: 2 });
    await Category.findByIdAndUpdate(designCategory._id, { postCount: 1 });
    await Category.findByIdAndUpdate(businessCategory._id, { postCount: 1 });
    await Category.findByIdAndUpdate(lifestyleCategory._id, { postCount: 1 });

    console.log('Sample data created successfully!');
    console.log('Users created: 4');
    console.log('Categories created: 4');
    console.log('Posts created: 5');
    console.log('Comments created: 5');

    process.exit(0);
  } catch (error) {
    console.error('Error creating sample data:', error);
    process.exit(1);
  }
};

module.exports = sampleData;
