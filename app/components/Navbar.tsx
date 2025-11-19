'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const translations = {
  uz: {
    home: 'Bosh sahifa',
    services: 'Xizmatlar',
    about: 'Biz haqimizda',
    contact: 'Aloqa',
  },
  ru: {
    home: 'Главная',
    services: 'Услуги',
    about: 'О нас',
    contact: 'Контакты',
  },
  en: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
  },
}

interface NavbarProps {
  language: 'uz' | 'ru' | 'en'
  setLanguage: (lang: 'uz' | 'ru' | 'en') => void
}

export default function Navbar({ language, setLanguage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const t = translations[language]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">FB</span>
            </div>
            <span className={`text-2xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              FinBridge
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['home', 'services', 'about', 'contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'
                }`}
              >
                {t[item as keyof typeof t]}
              </motion.a>
            ))}

            <div className="flex items-center space-x-2">
              {(['uz', 'ru', 'en'] as const).map((lang) => (
                <motion.button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                    language === lang
                      ? 'bg-blue-600 text-white'
                      : scrolled
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {lang.toUpperCase()}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
              <span className={`block w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
              <span className={`block w-6 h-0.5 ${scrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 py-4 space-y-3">
            {['home', 'services', 'about', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                {t[item as keyof typeof t]}
              </a>
            ))}
            <div className="flex space-x-2 pt-2">
              {(['uz', 'ru', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    language === lang
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
