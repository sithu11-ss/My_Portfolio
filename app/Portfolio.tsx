'use client'

import React, { useState } from 'react'
import Home from './Portfolio/pages/Home'
import About from './Portfolio/pages/About'
import Skills from './Portfolio/pages/Skills'
import Projects from './Portfolio/pages/Projects'
import Blog from './Portfolio/pages/Blog'
import Resume from './Portfolio/pages/Resume'
import Contact from './Portfolio/pages/Contact'
import Navbar from './Portfolio/Components/Navbar/Navbar'

export type PageType = 'Home' | 'About' | 'Skills' | 'Projects' | 'Blog' | 'Resume' | 'Contact'

export default function Portfolio() {
  const [activePage, setActivePage] = useState<PageType>('Home')

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <Home setActivePage={setActivePage} />
      case 'About':
        return <About />
      case 'Skills':
        return <Skills />
      case 'Projects':
        return <Projects />
      case 'Blog':
        return <Blog />
      case 'Resume':
        return <Resume />
      case 'Contact':
        return <Contact />
      default:
        return <Home setActivePage={setActivePage} />
    }
  }

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {renderPage()}
    </div>
  )
}
