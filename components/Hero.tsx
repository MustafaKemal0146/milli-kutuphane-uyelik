'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { BookOpen, Search, Users, Database, ArrowRight, Sparkles, Globe, Award } from 'lucide-react'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Bilginin Kalbi",
      subtitle: "Türkiye'nin En Büyük Kütüphanesi",
      description: "Milyonlarca kitap, dergi ve dijital kaynak ile bilgiye ulaşmanın en modern yolu",
      stats: { books: "4.2M+", users: "500K+", digital: "2.1M+" }
    },
    {
      title: "Dijital Çağda Kütüphane",
      subtitle: "Modern Teknoloji ile Buluşan Bilgi",
      description: "Yapay zeka destekli arama, dijital koleksiyonlar ve interaktif öğrenme deneyimi",
      stats: { books: "4.2M+", users: "500K+", digital: "2.1M+" }
    },
    {
      title: "Araştırmanın Merkezi",
      subtitle: "Akademik Mükemmellik İçin",
      description: "Araştırmacılar, öğrenciler ve akademisyenler için özel tasarlanmış hizmetler",
      stats: { books: "4.2M+", users: "500K+", digital: "2.1M+" }
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const quickActions = [
    { icon: Search, title: "Katalog Ara", desc: "Milyonlarca kaynakta arama", color: "from-blue-500 to-blue-600" },
    { icon: BookOpen, title: "Dijital Kütüphane", desc: "Online kaynaklara erişim", color: "from-green-500 to-green-600" },
    { icon: Users, title: "Üyelik", desc: "Hemen üye ol", color: "from-purple-500 to-purple-600" },
    { icon: Database, title: "E-Veritabanları", desc: "Akademik kaynaklar", color: "from-orange-500 to-orange-600" },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-library-darkBlue via-blue-900 to-indigo-900">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 75% 75%, #3b82f6 0%, transparent 50%)',
            backgroundSize: '400% 400%',
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-library-gold rounded-full opacity-20"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 pt-32 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-2 mb-4"
            >
              <Sparkles className="w-6 h-6 text-library-gold" />
              <span className="text-library-gold font-semibold">Hoş Geldiniz</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="gradient-text">{slides[currentSlide].title}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl lg:text-3xl text-blue-200 mb-6 font-light"
            >
              {slides[currentSlide].subtitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg"
            >
              {slides[currentSlide].description}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mb-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-library-gold mb-1">
                  {slides[currentSlide].stats.books}
                </div>
                <div className="text-sm text-blue-200">Kitap</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-library-gold mb-1">
                  {slides[currentSlide].stats.users}
                </div>
                <div className="text-sm text-blue-200">Kullanıcı</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-library-gold mb-1">
                  {slides[currentSlide].stats.digital}
                </div>
                <div className="text-sm text-blue-200">Dijital Kaynak</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(212, 175, 55, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-library-gold text-library-darkBlue px-8 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-yellow-400 transition-all duration-300"
              >
                <Search className="w-5 h-5" />
                <span>Katalog Ara</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-library-darkBlue transition-all duration-300"
              >
                Dijital Kütüphane
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className={`glass rounded-2xl p-6 cursor-pointer group hover-lift`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">{action.title}</h3>
                <p className="text-blue-200 text-sm">{action.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center space-x-2 mt-12"
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-library-gold scale-125' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-library-gold rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}