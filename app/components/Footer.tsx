'use client'

import { motion } from 'framer-motion'

const translations = {
  uz: {
    description: "Kelajak moliyasining ishonchli hamkori",
    quickLinks: 'Tezkor havolalar',
    services: 'Xizmatlar',
    about: 'Biz haqimizda',
    contact: 'Aloqa',
    legal: 'Huquqiy',
    privacy: 'Maxfiylik siyosati',
    terms: 'Foydalanish shartlari',
    followUs: 'Bizni kuzating',
    rights: '© 2024 FinBridge. Barcha huquqlar himoyalangan.',
  },
  ru: {
    description: 'Надежный партнер финансов будущего',
    quickLinks: 'Быстрые ссылки',
    services: 'Услуги',
    about: 'О нас',
    contact: 'Контакты',
    legal: 'Правовая информация',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    followUs: 'Следите за нами',
    rights: '© 2024 FinBridge. Все права защищены.',
  },
  en: {
    description: 'Trusted partner for future finance',
    quickLinks: 'Quick Links',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    followUs: 'Follow Us',
    rights: '© 2024 FinBridge. All rights reserved.',
  },
}

interface FooterProps {
  language: 'uz' | 'ru' | 'en'
}

export default function Footer({ language }: FooterProps) {
  const t = translations[language]

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FB</span>
              </div>
              <span className="text-2xl font-bold">FinBridge</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t.description}
            </p>
            <div className="flex space-x-3">
              {['📘', '📷', '💼', '✈️'].map((icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all"
                >
                  <span className="text-xl">{icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-3">
              {[
                { label: t.services, href: '#services' },
                { label: t.about, href: '#about' },
                { label: t.contact, href: '#contact' },
              ].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center"
                  >
                    <span className="mr-2">→</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4">{t.legal}</h3>
            <ul className="space-y-3">
              {[
                { label: t.privacy, href: '#' },
                { label: t.terms, href: '#' },
              ].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center"
                  >
                    <span className="mr-2">→</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4">{t.contact}</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-3">
                <span className="text-xl">📍</span>
                <span>Tashkent, Uzbekistan</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-xl">✉️</span>
                <a href="mailto:info@finbridge.uz" className="hover:text-white transition-colors">
                  info@finbridge.uz
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-xl">📞</span>
                <a href="tel:+998711234567" className="hover:text-white transition-colors">
                  +998 71 123 45 67
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              {t.rights}
            </p>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition-all shadow-lg hover:shadow-blue-500/50"
            >
              ↑ {language === 'uz' ? 'Yuqoriga' : language === 'ru' ? 'Наверх' : 'Back to top'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
