'use client'

import React, { useState } from 'react'
import type { PageType } from '../../../Portfolio'

interface NavbarProps {
  activePage: PageType
  setActivePage: (page: PageType) => void
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems: PageType[] = ['Home', 'About', 'Skills', 'Blog', 'Resume', 'Contact']

  const handleNavClick = (item: PageType) => {
    setActivePage(item)
    setIsMobileMenuOpen(false)
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black shadow-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('Home')}
          className="text-2xl font-bold text-white tracking-wide cursor-pointer hover:scale-105 transition-transform"
        >
          Sithum Hansaka
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-10 text-white font-medium">
          {navItems.map((item) => (
            <li
              key={item}
              onClick={() => handleNavClick(item)}
              className="relative group cursor-pointer text-lg"
            >
              <span className={`transition-colors duration-300 ${
                activePage === item 
                  ? 'text-blue-400' 
                  : 'group-hover:text-blue-300'
              }`}>
                {item}
              </span>
              <span className={`absolute left-0 -bottom-1 h-[2px] bg-blue-300 transition-all duration-300 ${
                activePage === item 
                  ? 'w-full' 
                  : 'w-0 group-hover:w-full'
              }`}></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div 
          className="md:hidden text-white text-3xl cursor-pointer z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-black/95 backdrop-blur-xl z-40">
          <ul className="flex flex-col items-center justify-center h-full space-y-8 text-white">
            {navItems.map((item) => (
              <li
                key={item}
                onClick={() => handleNavClick(item)}
                className={`text-2xl font-medium cursor-pointer transition-all duration-300 ${
                  activePage === item 
                    ? 'text-blue-400 scale-110' 
                    : 'hover:text-blue-300 hover:scale-105'
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
  