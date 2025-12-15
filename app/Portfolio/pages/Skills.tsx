'use client'

import React, { useEffect, useState, useRef } from 'react'

export default function Skills() {
  const [mounted, setMounted] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleSkills, setVisibleSkills] = useState<Set<string>>(new Set())
  const skillRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const observers: IntersectionObserver[] = []

    skillRefs.current.forEach((ref, skillId) => {
      if (!ref) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSkills((prev) => new Set([...prev, skillId]))
            }
          })
        },
        { threshold: 0.3 }
      )

      observer.observe(ref)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [mounted, activeCategory])

  const categories = ['All', 'Frontend', 'Backend', 'Tools', 'Design', 'Mobile']

  const skillCategories = {
    Frontend: [
      { name: 'React', level: 95, icon: '⚛️', color: 'from-blue-400 to-cyan-400', years: '2+' },
      { name: 'Next.js', level: 90, icon: '▲', color: 'from-gray-400 to-gray-600', years: '2+' },
      { name: 'TypeScript', level: 88, icon: '📘', color: 'from-blue-500 to-indigo-500', years: '2+' },
      { name: 'JavaScript', level: 92, icon: '🟨', color: 'from-yellow-400 to-orange-400', years: '3+' },
      { name: 'HTML/CSS', level: 95, icon: '🎨', color: 'from-pink-400 to-purple-400', years: '4+' },
      { name: 'Tailwind CSS', level: 90, icon: '💨', color: 'from-cyan-400 to-blue-400', years: '2+' },
    ],
    Backend: [
      { name: 'Node.js', level: 58, icon: '🟢', color: 'from-green-400 to-emerald-400', years: '1+' },
      { name: 'Python', level: 50, icon: '🐍', color: 'from-yellow-400 to-orange-400', years: '3+' },
      { name: 'MongoDB', level: 60, icon: '🍃', color: 'from-green-500 to-emerald-500', years: '1+' },
      { name: 'REST APIs', level: 40, icon: '🔌', color: 'from-purple-400 to-pink-400', years: '1+' },
    ],
    Tools: [
      { name: 'Git', level: 90, icon: '📦', color: 'from-orange-400 to-red-400', years: '2+' },
      { name: 'Docker', level: 35, icon: '🐳', color: 'from-blue-500 to-cyan-500', years: '1+' },
      { name: 'AWS', level: 40, icon: '☁️', color: 'from-orange-500 to-yellow-500', years: '1+' },
      { name: 'Firebase', level: 45, icon: '🔥', color: 'from-yellow-400 to-orange-400', years: '2+' },
      { name: 'Vercel', level: 80, icon: '▲', color: 'from-black to-gray-600', years: '2+' },
      { name: 'VS Code', level: 95, icon: '💻', color: 'from-blue-500 to-indigo-500', years: '4+' },
    ],
    Design: [
      { name: 'Figma', level: 85, icon: '🎨', color: 'from-purple-400 to-pink-400', years: '2+' },
      { name: 'UI/UX Design', level: 82, icon: '✨', color: 'from-blue-400 to-purple-400', years: '2+' },
      
    ],
    Mobile: [
      { name: 'React Native', level: 70, icon: '📱', color: 'from-blue-400 to-cyan-400', years: '2+' },
      { name: 'Flutter', level: 50, icon: '🐦', color: 'from-blue-500 to-indigo-500', years: '2+' },
      
    ],
  }

  const allSkills = Object.values(skillCategories).flat()
  const filteredSkills = activeCategory === 'All' 
    ? allSkills 
    : skillCategories[activeCategory as keyof typeof skillCategories] || []

  useEffect(() => {
    setVisibleSkills(new Set())
  }, [activeCategory])

  const CircularProgress = ({ level, color, size = 80 }: { level: number; color: string; size?: number }) => {
    const radius = size / 2 - 8
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (level / 100) * circumference
    const gradientId = `gradient-${color.replace(/\s/g, '-')}-${level}`

    // Extract colors from Tailwind gradient classes
    const getGradientColors = (colorClass: string) => {
      if (colorClass.includes('blue-400') && colorClass.includes('cyan-400')) {
        return { start: '#60a5fa', end: '#22d3ee' }
      } else if (colorClass.includes('blue-500') && colorClass.includes('indigo-500')) {
        return { start: '#3b82f6', end: '#6366f1' }
      } else if (colorClass.includes('green-400') && colorClass.includes('emerald-400')) {
        return { start: '#4ade80', end: '#34d399' }
      } else if (colorClass.includes('yellow-400') && colorClass.includes('orange-400')) {
        return { start: '#facc15', end: '#fb923c' }
      } else if (colorClass.includes('pink-400') && colorClass.includes('purple-400')) {
        return { start: '#f472b6', end: '#a78bfa' }
      } else if (colorClass.includes('purple-400') && colorClass.includes('pink-400')) {
        return { start: '#a78bfa', end: '#f472b6' }
      }
      return { start: '#60a5fa', end: '#a78bfa' }
    }

    const gradientColors = getGradientColors(color)

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={gradientColors.start} />
              <stop offset="100%" stopColor={gradientColors.end} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-white/10"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={mounted ? offset : circumference}
            strokeLinecap="round"
            className="transition-all duration-1000"
            style={{ transitionDelay: '300ms' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-white">{level}%</span>
        </div>
      </div>
    )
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
                Skills & Expertise
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              A comprehensive overview of my technical skills and proficiency levels across various technologies
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Category Filter Buttons */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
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

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredSkills.map((skill, index) => {
              const skillId = `${skill.name}-${index}`
              return (
                <div
                  key={skillId}
                  ref={(el) => {
                    if (el) {
                      skillRefs.current.set(skillId, el)
                    } else {
                      skillRefs.current.delete(skillId)
                    }
                  }}
                  className={`group transition-all duration-1000 ${
                    visibleSkills.has(skillId) || mounted
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-10 scale-95'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20">
                    {/* Skill Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                          {skill.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {skill.name}
                          </h3>
                          <p className="text-sm text-gray-400">{skill.years} years</p>
                        </div>
                      </div>
                      <CircularProgress level={skill.level} color={skill.color} size={70} />
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-2">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-400">Proficiency</span>
                        <span className="text-sm font-semibold text-white">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 group-hover:shadow-lg group-hover:shadow-blue-500/50`}
                          style={{
                            width: mounted ? `${skill.level}%` : '0%',
                            transitionDelay: `${index * 50 + 300}ms`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Skills Summary Cards */}
          <div className={`grid md:grid-cols-4 gap-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
            {[
              { 
                label: 'Total Skills', 
                value: allSkills.length.toString(), 
                icon: '🎯',
                color: 'from-blue-400 to-cyan-400'
              },
              { 
                label: 'Expert Level', 
                value: allSkills.filter(s => s.level >= 90).length.toString(), 
                icon: '⭐',
                color: 'from-yellow-400 to-orange-400'
              },
              { 
                label: 'Categories', 
                value: categories.length.toString(), 
                icon: '📚',
                color: 'from-purple-400 to-pink-400'
              },
              { 
                label: 'Years Experience', 
                value: '1+', 
                icon: '🚀',
                color: 'from-green-400 to-emerald-400'
              },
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

          {/* Additional Info Section */}
          <div className={`mt-16 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '800ms' }}>
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Continuous Learning
              </span>
            </h2>
            <p className="text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
              Technology is constantly evolving, and so am I. I'm always learning new frameworks, tools, and best practices 
              to stay at the forefront of web development. My skill set continues to grow as I take on new challenges and 
              explore innovative solutions to complex problems.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
