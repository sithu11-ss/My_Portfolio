'use client'

import React, { useEffect, useState, useRef } from 'react'

export default function About() {
  const [mounted, setMounted] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set())
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => new Set([...prev, index]))
            }
          })
        },
        { threshold: 0.1 }
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [mounted])

  const skills = [
    { name: 'React', level: 90, color: 'from-blue-400 to-cyan-400' },
    { name: 'TypeScript', level: 85, color: 'from-blue-500 to-indigo-500' },
    { name: 'Node.js', level: 88, color: 'from-green-400 to-emerald-400' },
    { name: 'Next.js', level: 87, color: 'from-gray-400 to-gray-600' },
    { name: 'Project Management', level: 82, color: 'from-yellow-400 to-orange-400' },
    { name: 'UI/UX Design', level: 80, color: 'from-pink-400 to-purple-400' },
  ]

  const interests = [
    { icon: '💻', title: 'Web Development', desc: 'Building modern web applications' },
    { icon: '🎨', title: 'UI/UX Design', desc: 'Creating beautiful user experiences' },
    { icon: '🚀', title: 'Innovation', desc: 'Exploring new technologies' },
    { icon: '📱', title: 'Mobile Apps', desc: 'Cross-platform development' },
  ]

  const timeline = [
    { year: '2025', title: 'Started Journey', desc: 'Began my career in web development' },
    { year: '2025', title: 'Full Stack Developer', desc: 'Mastered React and Node.js' },
    
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(40)].map((_, i) => (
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
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse opacity-50"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDelay: '1.5s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                About Me
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* About Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Left: Story */}
            <div
              ref={(el) => { sectionRefs.current[0] = el }}
              className={`transition-all duration-1000 ${visibleSections.has(0) || mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mr-4"></span>
                  My Story
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  I'm a passionate full-stack developer with a love for creating beautiful, functional, and user-friendly applications. 
                  My journey in tech started with curiosity and has evolved into a career dedicated to solving real-world problems through code.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  I specialize in modern web technologies and enjoy working on projects that challenge me to learn and grow. 
                  When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  My goal is to build applications that not only look great but also provide exceptional user experiences and make a positive impact.
                </p>
              </div>
            </div>

            {/* Right: Personal Info */}
            <div
              ref={(el) => { sectionRefs.current[1] = el }}
              className={`transition-all duration-1000 ${visibleSections.has(1) || mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full mr-4"></span>
                  Personal Info
                </h2>
                <div className="space-y-4">
                  {[
                    { label: 'Location', value: 'Colombo, Sri Lanka' },
                    { label: 'Email', value: 'sithumhansaka2022@gmail.com' },
                    { label: 'Phone', value: '+94 70 535 0758' },
                    { label: 'Freelance', value: 'Available' },
                  ].map((info, index) => (
                    <div key={index} className="flex items-center group">
                      <span className="text-blue-400 font-semibold w-24">{info.label}:</span>
                      <span className="text-gray-300 group-hover:text-white transition-colors">{info.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div
            ref={(el) => { sectionRefs.current[2] = el }}
            className={`mb-16 transition-all duration-1000 ${visibleSections.has(2) || mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <h2 className="text-4xl font-bold text-white mb-8 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white font-semibold">{skill.name}</span>
                    <span className="text-gray-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 group-hover:shadow-lg group-hover:shadow-blue-500/50`}
                      style={{
                        width: mounted ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 100}ms`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests Section */}
          <div
            ref={(el) => { sectionRefs.current[3] = el }}
            className={`mb-16 transition-all duration-1000 ${visibleSections.has(3) || mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '600ms' }}
          >
            <h2 className="text-4xl font-bold text-white mb-8 text-center">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Interests & Hobbies
              </span>
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {interests.map((interest, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 text-center group"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {interest.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{interest.title}</h3>
                  <p className="text-gray-400 text-sm">{interest.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Section */}
          <div
            ref={(el) => { sectionRefs.current[4] = el }}
            className={`transition-all duration-1000 ${visibleSections.has(4) || mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '800ms' }}
          >
            <h2 className="text-4xl font-bold text-white mb-8 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Career Timeline
              </span>
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2"></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-4 border-black transform md:-translate-x-1/2 z-10 animate-pulse"></div>

                    {/* Content Card */}
                    <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                      <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105">
                        <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text mb-2">
                          {item.year}
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
