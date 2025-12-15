'use client'

import React, { useEffect, useState, useRef } from 'react'

export default function Resume() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'certifications'>('experience')
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => new Set([...prev, index]))
            }
          })
        },
        { threshold: 0.2 }
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [mounted, activeTab])

  useEffect(() => {
    setVisibleItems(new Set())
    itemRefs.current = []
  }, [activeTab])

  const experience = [
    // {
    //   id: 1,
    //   company: 'Tech Solutions Inc.',
    //   position: 'Senior Full Stack Developer',
    //   period: '2022 - Present',
    //   location: 'Colombo, Sri Lanka',
    //   description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies.',
    //   achievements: [
    //     'Led a team of 5 developers in building a high-traffic e-commerce platform',
    //     'Improved application performance by 40% through optimization',
    //     'Implemented CI/CD pipelines reducing deployment time by 60%',
    //   ],
    //   technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'Docker'],
    // },
    // {
    //   id: 2,
    //   company: 'Digital Innovations Ltd.',
    //   position: 'Full Stack Developer',
    //   period: '2021 - 2022',
    //   location: 'Colombo, Sri Lanka',
    //   description: 'Developed and maintained multiple client projects using modern web technologies.',
    //   achievements: [
    //     'Built 10+ responsive web applications for various clients',
    //     'Collaborated with designers to implement pixel-perfect UIs',
    //     'Reduced bug reports by 30% through improved testing practices',
    //   ],
    //   technologies: ['React', 'Express', 'PostgreSQL', 'TypeScript'],
    // },
    {
      id: 3,
      company: 'Sphiria Digital Studio',
      position: 'Junior Web Developer',
      period: '2025 - Present',
      location: 'Remote',
      description: 'Started my professional journey building web applications and learning best practices.',
      achievements: [
        'Developed 5+ web applications from scratch',
        'Learned modern JavaScript frameworks and tools',
        'Contributed to open-source projects',
      ],
      technologies: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    },
  ]

  const education = [
    {
      id: 1,
      institution: 'NSBM Green University',
      degree: 'Bachelor of Science in Computer Science',
      period: '2016 - 2020',
      location: 'Colombo, Sri Lanka',
      description: 'Focused on software engineering, algorithms, and web technologies.',
      achievements: [

        'Final Year Project: AI-powered recommendation system',
      ],
    },
    {
      id: 2,
      institution: 'Online Learning Platforms',
      degree: 'Various Certifications & Courses',
      period: '2024 - Present',
      location: 'Online',
      description: 'Continuous learning through online platforms and professional development.',
      achievements: [
        'Completed 20+ courses on web development',
        'Earned certifications in cloud technologies',
        'Stayed updated with latest industry trends',
      ],
    },
  ]

  const certifications = [
    {
      id: 1,
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2025',
      credential: 'AWS-CSA-2023',
      icon: '☁️',
    },
    {
      id: 2,
      name: 'React Advanced Patterns',
      issuer: 'Frontend Masters',
      date: '2024',
      credential: 'FEM-REACT-ADV',
      icon: '⚛️',
    },
    {
      id: 3,
      name: 'Node.js Advanced Development',
      issuer: 'Udemy',
      date: '2025',
      credential: 'UDEMY-NODE-ADV',
      icon: '🟢',
    },
    {
      id: 4,
      name: 'TypeScript Mastery',
      issuer: 'Pluralsight',
      date: '2024',
      credential: 'PS-TS-MASTERY',
      icon: '📘',
    },
    {
      id: 5,
      name: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2025',
      credential: 'MDB-DEV-2022',
      icon: '🍃',
    },
    {
      id: 6,
      name: 'Docker & Kubernetes',
      issuer: 'Coursera',
      date: '2025',
      credential: 'COURSERA-DOCKER',
      icon: '🐳',
    },
  ]

  const handleDownload = () => {
    // In a real application, this would download the actual resume PDF
    alert('Resume download functionality - Replace with actual PDF download')
  }

  const renderExperience = () => (
    <div className="space-y-8">
      {experience.map((exp, index) => (
        <div
          key={exp.id}
          ref={(el) => { itemRefs.current[index] = el }}
          className={`transition-all duration-1000 ${
            visibleItems.has(index) || mounted
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-10'
          }`}
          style={{ transitionDelay: `${index * 150}ms` }}
        >
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div className="mb-4 md:mb-0">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {exp.position}
                </h3>
                <h4 className="text-xl text-blue-400 font-semibold mb-2">{exp.company}</h4>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <span>📅</span> {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <span>📍</span> {exp.location}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
            <div className="mb-4">
              <h5 className="text-white font-semibold mb-2">Key Achievements:</h5>
              <ul className="space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="text-gray-300 flex items-start gap-2">
                    <span className="text-blue-400 mt-1">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300 hover:border-blue-500/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderEducation = () => (
    <div className="space-y-8">
      {education.map((edu, index) => (
        <div
          key={edu.id}
          ref={(el) => { itemRefs.current[index] = el }}
          className={`transition-all duration-1000 ${
            visibleItems.has(index) || mounted
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-10'
          }`}
          style={{ transitionDelay: `${index * 150}ms` }}
        >
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
              <h4 className="text-xl text-purple-400 font-semibold mb-2">{edu.institution}</h4>
              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <span>📅</span> {edu.period}
                </span>
                <span className="flex items-center gap-1">
                  <span>📍</span> {edu.location}
                </span>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">{edu.description}</p>
            <div>
              <h5 className="text-white font-semibold mb-2">Highlights:</h5>
              <ul className="space-y-2">
                {edu.achievements.map((achievement, i) => (
                  <li key={i} className="text-gray-300 flex items-start gap-2">
                    <span className="text-purple-400 mt-1">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderCertifications = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {certifications.map((cert, index) => (
        <div
          key={cert.id}
          ref={(el) => { itemRefs.current[index] = el }}
          className={`transition-all duration-1000 ${
            visibleItems.has(index) || mounted
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-10 scale-95'
          }`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/20 h-full">
            <div className="text-5xl mb-4">{cert.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
            <p className="text-pink-400 font-semibold mb-2">{cert.issuer}</p>
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>{cert.date}</span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded">{cert.credential}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(45)].map((_, i) => (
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
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse opacity-40 transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '2s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className={`text-center mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Resume
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              My professional journey, education, and achievements
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8"></div>
            
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>📥</span>
                <span>Download Resume</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            {[
              { id: 'experience', label: 'Experience', icon: '💼' },
              { id: 'education', label: 'Education', icon: '🎓' },
              { id: 'certifications', label: 'Certifications', icon: '🏆' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/50 scale-105'
                    : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-blue-500/50'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === 'experience' && renderExperience()}
            {activeTab === 'education' && renderEducation()}
            {activeTab === 'certifications' && renderCertifications()}
          </div>

          {/* Summary Stats */}
          <div className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
            {[
              { label: 'Years Experience', value: '1+', icon: '💼', color: 'from-blue-400 to-cyan-400' },
              { label: 'Companies', value: '1+', icon: '🏢', color: 'from-purple-400 to-pink-400' },
              { label: 'Projects', value: '10+', icon: '🚀', color: 'from-yellow-400 to-orange-400' },
              { label: 'Certifications', value: certifications.length.toString(), icon: '🏆', color: 'from-green-400 to-emerald-400' },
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
