'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const translations = {
  uz: {
    title: 'Bizning xizmatlarimiz',
    subtitle: "Moliyaviy maqsadlaringizga erishish uchun keng ko'lamli yechimlar",
    services: [
      {
        title: 'Korporativ moliya',
        description: "Korporatsiyalar uchun professional moliyaviy maslahat va strategik rejalashtirish xizmatlari",
        features: ['Moliyaviy tahlil', 'Investitsiya strategiyasi', 'Risk boshqaruvi'],
      },
      {
        title: 'Investitsiya boshqaruvi',
        description: 'Daromadingizni maksimal darajada oshirish uchun professional portfel boshqaruvi',
        features: ['Portfel diversifikatsiyasi', 'Bozor tahlili', 'Aktiv boshqaruv'],
      },
      {
        title: 'Moliyaviy maslahat',
        description: "Shaxsiy va biznes moliyaviy maqsadlaringizga erishish uchun ekspert ko'rsatmalari",
        features: ['Moliyaviy rejalashtirish', 'Soliq optimizatsiyasi', 'Pensiya rejalashtirish'],
      },
      {
        title: 'Raqamli to\'lovlar',
        description: "Xavfsiz va tez xalqaro pul o'tkazmalari hamda to'lov yechimlari",
        features: ["Xalqaro o'tkazmalar", 'Raqamli hamyonlar', 'Kriptovalyuta operatsiyalari'],
      },
      {
        title: 'Kredit xizmatlari',
        description: "Biznes va shaxsiy ehtiyojlaringiz uchun moslashtirilgan kredit yechimlari",
        features: ['Biznes kreditlari', 'Ipoteka kreditlari', 'Avtomobil kreditlari'],
      },
      {
        title: 'Sug\'urta xizmatlari',
        description: "Kelajagingizni himoya qilish uchun keng ko'lamli sug'urta mahsulotlari",
        features: ["Hayot sug'urtasi", "Mulk sug'urtasi", "Biznes sug'urtasi"],
      },
    ],
  },
  ru: {
    title: 'Наши услуги',
    subtitle: 'Комплексные решения для достижения ваших финансовых целей',
    services: [
      {
        title: 'Корпоративные финансы',
        description: 'Профессиональные финансовые консультации и стратегическое планирование для корпораций',
        features: ['Финансовый анализ', 'Инвестиционная стратегия', 'Управление рисками'],
      },
      {
        title: 'Управление инвестициями',
        description: 'Профессиональное управление портфелем для максимизации вашей прибыли',
        features: ['Диверсификация портфеля', 'Анализ рынка', 'Активное управление'],
      },
      {
        title: 'Финансовый консалтинг',
        description: 'Экспертные рекомендации для достижения личных и бизнес-целей',
        features: ['Финансовое планирование', 'Налоговая оптимизация', 'Пенсионное планирование'],
      },
      {
        title: 'Цифровые платежи',
        description: 'Безопасные и быстрые международные переводы и платежные решения',
        features: ['Международные переводы', 'Цифровые кошельки', 'Криптовалютные операции'],
      },
      {
        title: 'Кредитные услуги',
        description: 'Индивидуальные кредитные решения для бизнеса и личных нужд',
        features: ['Бизнес-кредиты', 'Ипотечные кредиты', 'Автокредиты'],
      },
      {
        title: 'Страховые услуги',
        description: 'Комплексные страховые продукты для защиты вашего будущего',
        features: ['Страхование жизни', 'Страхование имущества', 'Бизнес-страхование'],
      },
    ],
  },
  en: {
    title: 'Our Services',
    subtitle: 'Comprehensive solutions to achieve your financial goals',
    services: [
      {
        title: 'Corporate Finance',
        description: 'Professional financial consulting and strategic planning services for corporations',
        features: ['Financial Analysis', 'Investment Strategy', 'Risk Management'],
      },
      {
        title: 'Investment Management',
        description: 'Professional portfolio management to maximize your returns',
        features: ['Portfolio Diversification', 'Market Analysis', 'Active Management'],
      },
      {
        title: 'Financial Consulting',
        description: 'Expert guidance to achieve your personal and business financial goals',
        features: ['Financial Planning', 'Tax Optimization', 'Retirement Planning'],
      },
      {
        title: 'Digital Payments',
        description: 'Secure and fast international money transfers and payment solutions',
        features: ['International Transfers', 'Digital Wallets', 'Cryptocurrency Operations'],
      },
      {
        title: 'Credit Services',
        description: 'Tailored credit solutions for business and personal needs',
        features: ['Business Loans', 'Mortgage Loans', 'Auto Loans'],
      },
      {
        title: 'Insurance Services',
        description: 'Comprehensive insurance products to protect your future',
        features: ['Life Insurance', 'Property Insurance', 'Business Insurance'],
      },
    ],
  },
}

interface ServicesProps {
  language: 'uz' | 'ru' | 'en'
}

export default function Services({ language }: ServicesProps) {
  const t = translations[language]
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {t.services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group"
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 border-2 border-blue-500 rounded-2xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  scale: hoveredIndex === index ? 1 : 0.95,
                }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <motion.div
                  className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-2xl text-white">
                    {['💼', '📈', '💡', '💳', '💰', '🛡️'][index]}
                  </span>
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center space-x-2"
                    >
                      <svg
                        className="w-5 h-5 text-blue-600 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
