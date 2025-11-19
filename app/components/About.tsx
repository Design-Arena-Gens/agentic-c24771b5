'use client'

import { motion } from 'framer-motion'

const translations = {
  uz: {
    title: 'Biz haqimizda',
    subtitle: 'Moliyaviy xizmatlar sohasida yetakchi platformamiz',
    description:
      "FinBridge - bu zamonaviy texnologiyalar va moliyaviy tajriba uyg'unligi. Biz mijozlarimizga xavfsiz, tezkor va innovatsion moliyaviy yechimlarni taqdim etamiz. Bizning missiyamiz - har bir inson va biznes uchun moliyaviy kelajakni qurishga yordam berish.",
    mission: 'Bizning missiyamiz',
    missionText:
      "Kelajak moliyasini qurishda ishonchli hamkor bo'lish va mijozlarimizga eng yaxshi xizmatlarni taqdim etish",
    vision: 'Bizning viziyamiz',
    visionText:
      "O'rta Osiyo mintaqasida yetakchi moliyaviy texnologiya platformasiga aylanish",
    values: 'Bizning qadriyatlarimiz',
    valuesList: [
      { title: 'Ishonch', description: "Mijozlarimiz bilan uzoq muddatli munosabatlar quramiz" },
      { title: 'Innovatsiya', description: "Doimo yangi texnologiyalarni qo'llaymiz" },
      { title: 'Xavfsizlik', description: 'Malumotlar xavfsizligi bizning ustuvor vazifamiz' },
      { title: 'Professionallik', description: "Yuqori malakali mutaxassislar jamoasi" },
    ],
  },
  ru: {
    title: 'О нас',
    subtitle: 'Ведущая платформа финансовых услуг',
    description:
      'FinBridge - это сочетание современных технологий и финансового опыта. Мы предоставляем нашим клиентам безопасные, быстрые и инновационные финансовые решения. Наша миссия - помочь каждому человеку и бизнесу построить финансовое будущее.',
    mission: 'Наша миссия',
    missionText:
      'Быть надежным партнером в построении финансов будущего и предоставлять лучшие услуги нашим клиентам',
    vision: 'Наше видение',
    visionText:
      'Стать ведущей платформой финансовых технологий в регионе Центральной Азии',
    values: 'Наши ценности',
    valuesList: [
      { title: 'Доверие', description: 'Строим долгосрочные отношения с нашими клиентами' },
      { title: 'Инновации', description: 'Постоянно применяем новые технологии' },
      { title: 'Безопасность', description: 'Безопасность данных - наш приоритет' },
      { title: 'Профессионализм', description: 'Команда высококвалифицированных специалистов' },
    ],
  },
  en: {
    title: 'About Us',
    subtitle: 'Leading financial services platform',
    description:
      'FinBridge is the combination of modern technology and financial expertise. We provide our clients with secure, fast and innovative financial solutions. Our mission is to help every person and business build a financial future.',
    mission: 'Our Mission',
    missionText:
      'To be a trusted partner in building the finance of the future and providing the best services to our clients',
    vision: 'Our Vision',
    visionText:
      'To become the leading financial technology platform in the Central Asia region',
    values: 'Our Values',
    valuesList: [
      { title: 'Trust', description: 'Building long-term relationships with our clients' },
      { title: 'Innovation', description: 'Constantly applying new technologies' },
      { title: 'Security', description: 'Data security is our priority' },
      { title: 'Professionalism', description: 'Team of highly qualified specialists' },
    ],
  },
}

interface AboutProps {
  language: 'uz' | 'ru' | 'en'
}

export default function About({ language }: AboutProps) {
  const t = translations[language]

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <motion.div
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Main Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 mb-16"
        >
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            {t.description}
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-3xl">🎯</span>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t.mission}</h3>
            <p className="text-gray-600 leading-relaxed">{t.missionText}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-3xl">🚀</span>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t.vision}</h3>
            <p className="text-gray-600 leading-relaxed">{t.visionText}</p>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {t.values}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.valuesList.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                <motion.div
                  className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-2xl">
                    {['🤝', '💡', '🔒', '⭐'][index]}
                  </span>
                </motion.div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10+', label: language === 'uz' ? 'Yillik tajriba' : language === 'ru' ? 'Лет опыта' : 'Years Experience' },
              { value: '500+', label: language === 'uz' ? 'Xursand mijozlar' : language === 'ru' ? 'Довольных клиентов' : 'Happy Clients' },
              { value: '50+', label: language === 'uz' ? 'Mutaxassislar' : language === 'ru' ? 'Специалистов' : 'Specialists' },
              { value: '24/7', label: language === 'uz' ? 'Qo\'llab-quvvatlash' : language === 'ru' ? 'Поддержка' : 'Support' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
