'use client'

import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  const [language, setLanguage] = useState<'uz' | 'ru' | 'en'>('uz')

  return (
    <main className="min-h-screen">
      <Navbar language={language} setLanguage={setLanguage} />
      <Hero language={language} />
      <Services language={language} />
      <About language={language} />
      <Contact language={language} />
      <Footer language={language} />
    </main>
  )
}
