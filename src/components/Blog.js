import React, { useState } from 'react';
import { FiCalendar, FiUser, FiTag, FiHeart, FiShare2, FiBookmark } from 'react-icons/fi';

const Blog = () => {
  const [likedPosts, setLikedPosts] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts', count: 6 },
    { id: 'tech', name: 'Technology', count: 2 },
    { id: 'ai', name: 'AI & ML', count: 2 },
    { id: 'career', name: 'Career', count: 2 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Web Development",
      excerpt: "Explore how artificial intelligence is revolutionizing the way we build websites and applications...",
      content: "Artificial Intelligence is transforming web development in unprecedented ways. From automated code generation to intelligent user experiences, AI is becoming an essential tool for modern developers...",
      date: "March 15, 2026",
      author: "Bravine Ochieng",
      category: "tech",
      readTime: "5 min read",
      image: "https://picsum.photos/id/0/800/400",
      tags: ["AI", "Web Development", "Technology"],
      likes: 24
    },
    {
      id: 2,
      title: "Getting Started with React Hooks",
      excerpt: "Learn how to use React Hooks to build more efficient and maintainable components...",
      content: "React Hooks have revolutionized how we write React components. They allow us to use state and other React features without writing classes...",
      date: "March 10, 2026",
      author: "Bravine Ochieng",
      category: "tech",
      readTime: "7 min read",
      image: "https://picsum.photos/id/1/800/400",
      tags: ["React", "JavaScript", "Web Development"],
      likes: 42
    },
    {
      id: 3,
      title: "Understanding Large Language Models",
      excerpt: "A comprehensive guide to LLMs and how they're changing the AI landscape...",
      content: "Large Language Models (LLMs) like GPT-4 are revolutionizing natural language processing. They can understand, generate, and manipulate human language in ways previously thought impossible...",
      date: "March 5, 2026",
      author: "Bravine Ochieng",
      category: "ai",
      readTime: "8 min read",
      image: "https://picsum.photos/id/2/800/400",
      tags: ["AI", "LLM", "Machine Learning"],
      likes: 56
    },
    {
      id: 4,
      title: "How to Land Your First Tech Job",
      excerpt: "Practical tips and strategies for breaking into the tech industry...",
      content: "Breaking into tech can be challenging, but with the right approach, it's absolutely achievable. Here are proven strategies that have helped many developers land their first roles...",
      date: "February 28, 2026",
      author: "Bravine Ochieng",
      category: "career",
      readTime: "6 min read",
      image: "https://picsum.photos/id/3/800/400",
      tags: ["Career", "Jobs", "Advice"],
      likes: 38
    },
    {
      id: 5,
      title: "Prompt Engineering Best Practices",
      excerpt: "Master the art of crafting effective prompts for AI models...",
      content: "Prompt engineering is becoming a crucial skill in the AI era. Learn how to communicate effectively with AI models to get the best results...",
      date: "February 20, 2026",
      author: "Bravine Ochieng",
      category: "ai",
      readTime: "6 min read",
      image: "https://picsum.photos/id/4/800/400",
      tags: ["Prompt Engineering", "AI", "ChatGPT"],
      likes: 67
    },
    {
      id: 6,
      title: "Building a Personal Brand Online",
      excerpt: "Why personal branding matters and how to build yours effectively...",
      content: "In today's digital world, your personal brand is your most valuable asset. Learn how to establish and grow your online presence as a professional...",
      date: "February 15, 2026",
      author: "Bravine Ochieng",
      category: "career",
      readTime: "5 min read",
      image: "https://picsum.photos/id/5/800/400",
      tags: ["Personal Branding", "Career", "Networking"],
      likes: 31
    }
  ];

  const handleLike = (postId) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleShare = (post) => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      }).catch(console.log);
    } else {
      navigator.clipboard.writeText(`${post.title} - ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <section id="blog" className="blog">
      <div className="container">
        <h2 className="section-title">
          <span className="title-icon">📝</span>
          Latest Blog Posts
        </h2>
        <p className="section-subtitle">Sharing insights, tutorials, and thoughts on technology and career</p>
        
        {/* Categories */}
        <div className="blog-categories">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
              <span className="category-count">{category.count}</span>
            </button>
          ))}
        </div>
        
        {/* Blog Grid */}
        <div className="blog-grid">
          {filteredPosts.map(post => (
            <article className="blog-card fade-in" key={post.id}>
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <div className="blog-category-tag">{post.category}</div>
              </div>
              
              <div className="blog-content">
                <div className="blog-meta">
                  <span><FiCalendar /> {post.date}</span>
                  <span><FiUser /> {post.author}</span>
                  <span><FiTag /> {post.readTime}</span>
                </div>
                
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                
                <div className="blog-tags">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="blog-tag">#{tag}</span>
                  ))}
                </div>
                
                <div className="blog-actions">
                  <button 
                    className={`action-btn like-btn ${likedPosts[post.id] ? 'liked' : ''}`}
                    onClick={() => handleLike(post.id)}
                  >
                    <FiHeart /> 
                    <span>{likedPosts[post.id] ? post.likes + 1 : post.likes}</span>
                  </button>
                  <button className="action-btn" onClick={() => handleShare(post)}>
                    <FiShare2 /> Share
                  </button>
                  <button className="action-btn">
                    <FiBookmark /> Save
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h3>Subscribe to My Newsletter</h3>
            <p>Get the latest posts delivered right to your inbox</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;