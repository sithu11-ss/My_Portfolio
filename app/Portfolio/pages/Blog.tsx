'use client'

import React, { useEffect, useState, useRef } from 'react'

export default function Blog() {
  const [mounted, setMounted] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [visiblePosts, setVisiblePosts] = useState<Set<number>>(new Set())
  const postRefs = useRef<Map<number, HTMLElement>>(new Map())

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const observers: IntersectionObserver[] = []

    postRefs.current.forEach((ref, postId) => {
      if (!ref) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisiblePosts((prev) => new Set([...prev, postId]))
            }
          })
        },
        { threshold: 0.1 }
      )

      observer.observe(ref)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [mounted, activeCategory, searchQuery])

  const categories = ['All', 'Web Development', 'React', 'Node.js', 'Design', 'Tutorials', 'Tips']

  const blogPosts = [
    {
      id: 1,
      title: 'Building Scalable React Applications',
      category: 'React',
      excerpt: 'Learn how to structure and organize your React applications for scalability and maintainability. Best practices and patterns.',
      content: 'Full article content...',
      author: 'Sithum Hansaka',
      date: '2026-01-01',
      readTime: 'Stay tuned...',
      image: '⚛️',
      tags: ['React', 'JavaScript', 'Best Practices'],
      featured: true,
    },
    {
      id: 2,
      title: 'Mastering TypeScript in 2024',
      category: 'Web Development',
      excerpt: 'A comprehensive guide to TypeScript features, advanced types, and how to leverage them in modern web development.',
      content: 'Full article content...',
      author: 'Sithum Hansaka',
      date: '2026-01-03',
      readTime: 'Stay tuned...',
      image: '📘',
      tags: ['TypeScript', 'Web Development', 'Tutorial'],
      featured: true,
    },
    // {
    //   id: 3,
    //   title: 'Node.js Performance Optimization',
    //   category: 'Node.js',
    //   excerpt: 'Discover techniques to optimize your Node.js applications for better performance and scalability.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2024-01-05',
    //   readTime: '6 min read',
    //   image: '🟢',
    //   tags: ['Node.js', 'Performance', 'Backend'],
    //   featured: false,
    // },
    // {
    //   id: 4,
    //   title: 'Modern UI/UX Design Principles',
    //   category: 'Design',
    //   excerpt: 'Exploring the latest trends and principles in UI/UX design that create exceptional user experiences.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-12-28',
    //   readTime: '7 min read',
    //   image: '🎨',
    //   tags: ['Design', 'UI/UX', 'Tips'],
    //   featured: false,
    // },
    // {
    //   id: 5,
    //   title: 'Next.js 14: What\'s New and Exciting',
    //   category: 'Web Development',
    //   excerpt: 'A deep dive into Next.js 14 features, including the App Router, Server Components, and new capabilities.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-12-20',
    //   readTime: '10 min read',
    //   image: '▲',
    //   tags: ['Next.js', 'React', 'Tutorial'],
    //   featured: true,
    // },
    // {
    //   id: 6,
    //   title: 'CSS Grid vs Flexbox: When to Use What',
    //   category: 'Tutorials',
    //   excerpt: 'Understanding the differences between CSS Grid and Flexbox, and when to use each layout method.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-12-15',
    //   readTime: '5 min read',
    //   image: '📐',
    //   tags: ['CSS', 'Web Development', 'Tutorial'],
    //   featured: false,
    // },
    // {
    //   id: 7,
    //   title: '10 React Hooks Every Developer Should Know',
    //   category: 'React',
    //   excerpt: 'Essential React hooks that will improve your development workflow and code quality.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-12-10',
    //   readTime: '6 min read',
    //   image: '🪝',
    //   tags: ['React', 'Hooks', 'Tips'],
    //   featured: false,
    // },
    // {
    //   id: 8,
    //   title: 'Building RESTful APIs with Express',
    //   category: 'Node.js',
    //   excerpt: 'A step-by-step guide to creating robust RESTful APIs using Express.js and best practices.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-12-05',
    //   readTime: '9 min read',
    //   image: '🔌',
    //   tags: ['Node.js', 'Express', 'API', 'Tutorial'],
    //   featured: false,
    // },
    // {
    //   id: 9,
    //   title: 'Tailwind CSS: Utility-First CSS Framework',
    //   category: 'Web Development',
    //   excerpt: 'Why Tailwind CSS is becoming the go-to choice for modern web development and how to get started.',
    //   content: 'Full article content...',
    //   author: 'Sithum Hansaka',
    //   date: '2023-11-28',
    //   readTime: '4 min read',
    //   image: '💨',
    //   tags: ['Tailwind CSS', 'CSS', 'Tips'],
    //   featured: false,
    // },
  ]

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  useEffect(() => {
    setVisiblePosts(new Set())
  }, [activeCategory, searchQuery])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse opacity-40" style={{ animationDelay: '2s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className={`text-center mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Blog
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Insights, tutorials, and thoughts on web development, design, and technology
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Search Bar */}
          <div className={`max-w-2xl mx-auto mb-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">🔍</span>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '300ms' }}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/50 scale-105'
                    : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-blue-500/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id}
                  ref={(el) => {
                    if (el) {
                      postRefs.current.set(post.id, el)
                    } else {
                      postRefs.current.delete(post.id)
                    }
                  }}
                  className={`group transition-all duration-1000 ${
                    visiblePosts.has(post.id) || mounted
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-10 scale-95'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-full bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 overflow-hidden flex flex-col">
                    {/* Featured Badge */}
                    {post.featured && (
                      <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold rounded-full">
                        ⭐ Featured
                      </div>
                    )}

                    {/* Post Image/Icon */}
                    <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">
                      <div className="text-8xl group-hover:scale-110 transition-transform duration-500">
                        {post.image}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Post Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="mb-3">
                        <span className="text-xs text-blue-400 font-semibold">{post.category}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300 group-hover:border-blue-500/50 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <span>👤</span>
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <span>📅</span>
                            <span>{formatDate(post.date)}</span>
                          </span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Read More Button */}
                      <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
                        Read More →
                      </button>
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500 pointer-events-none rounded-2xl"></div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No articles found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          )}

          {/* Stats Section */}
          <div className={`grid md:grid-cols-4 gap-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
            {[
              { label: 'Total Articles', value: blogPosts.length.toString(), icon: '📝', color: 'from-blue-400 to-cyan-400' },
              { label: 'Categories', value: (categories.length - 1).toString(), icon: '📚', color: 'from-purple-400 to-pink-400' },
              { label: 'Featured Posts', value: blogPosts.filter(p => p.featured).length.toString(), icon: '⭐', color: 'from-yellow-400 to-orange-400' },
              { label: 'Total Views', value: '0', icon: '👁️', color: 'from-green-400 to-emerald-400' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 text-center group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className={`text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r ${stat.color} bg-clip-text mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

