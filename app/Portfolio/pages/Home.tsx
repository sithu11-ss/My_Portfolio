'use client'

import React, { useEffect, useState } from 'react'
import type { PageType } from '../../Portfolio'

interface HomeProps {
  setActivePage?: (page: PageType) => void
}

export default function Home({ setActivePage }: HomeProps) {
  const [mounted, setMounted] = useState(false)
  const [particles, setParticles] = useState<Array<{
    left: string
    top: string
    width: string
    height: string
    animationDelay: string
    animationDuration: string
  }>>([])

  useEffect(() => {
    setMounted(true)
    // Generate particles only on client side to avoid hydration mismatch
    setParticles(
      Array.from({ length: 50 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * 4 + 2}px`,
        height: `${Math.random() * 4 + 2}px`,
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${Math.random() * 3 + 2}s`,
      }))
    )
  }, [])

  const roles = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Software Engineer']
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!mounted) return

    const typeSpeed = isDeleting ? 50 : 100
    const current = roles[currentRole]

    if (!isDeleting && displayText === current) {
      setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setCurrentRole((prev) => (prev + 1) % roles.length)
    } else {
      const timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? current.substring(0, displayText.length - 1)
            : current.substring(0, displayText.length + 1)
        )
      }, typeSpeed)
      return () => clearTimeout(timeout)
    }
  }, [displayText, isDeleting, currentRole, mounted, roles])

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/20 animate-pulse"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.width,
              height: particle.height,
              animationDelay: particle.animationDelay,
              animationDuration: particle.animationDuration,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse opacity-50" style={{ animationDelay: '1s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <div className={`max-w-5xl w-full text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Greeting */}
          <div className="mb-6 animate-fade-in">
            <span className="text-xl md:text-2xl text-gray-400 font-light">Hello, I'm</span>
          </div>

          {/* Name */}
          <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
              Sithum Hansaka
            </span>
          </h1>

          {/* Animated Role Text */}
          <div className="h-16 md:h-20 mb-8 flex items-center justify-center">
            <span className="text-2xl md:text-4xl lg:text-5xl text-white font-semibold">
              I'm a{' '}
              <span className="text-blue-400 border-r-2 border-blue-400 animate-blink">
                {displayText}
              </span>
            </span>
          </div>

          {/* Description */}
          <p className={`text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
            Crafting beautiful digital experiences with modern technologies.
            Passionate about creating innovative solutions that make a difference.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-wrap gap-4 justify-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
            <button 
              onClick={() => {
                setActivePage?.('Projects')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
            >
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button 
              onClick={() => {
                setActivePage?.('Contact')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="px-8 py-4 border-2 border-white/30 rounded-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links / Stats */}
          <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '800ms' }}>
            {[
              { label: 'Projects', value: '10+' },
              { label: 'Experience', value: '1+ Years' },
              { label: 'Technologies', value: '10+' },
              { label: 'Happy Clients', value: '15+' },
            ].map((stat, index) => (
              <div
                key={index}
                className="group p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:bg-white/10"
              >
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className={`mt-12 animate-bounce transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '1000ms' }}>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-white/50 rounded-full animate-scroll"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
