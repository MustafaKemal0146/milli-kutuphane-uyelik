'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  BookOpen, 
  Users, 
  Award,
  Newspaper,
  TrendingUp,
  Eye,
  Share2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

export default function News() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentSlide, setCurrentSlide] = useState(0)

  const news = [
    {
      id: 1,
      title: "Milli Kütüphane Dijital Dönüşüm Projesi Başladı",
      excerpt: "Yapay zeka destekli yeni arama sistemi ve dijital arşiv projesi hayata geçiriliyor.",
      category: "Teknoloji",
      date: "2024-01-15",
      readTime: "5 dk",
      views: "12.5K",
      featured: true
    },
    {
      id: 2,
      title: "Nadir Eserler Sergisi: Osmanlı'dan Cumhuriyet'e",
      excerpt: "Türk tarihinin en değerli eserleri özel sergi ile ziyaretçilerle buluşuyor.",
      category: "Sergi",
      date: "2024-01-12",
      readTime: "3 dk",
      views: "8.7K",
      featured: false
    },
    {
      id: 3,
      title: "Yeni E-Kitap Koleksiyonu Eklendi",
      excerpt: "50.000 yeni e-kitap dijital kütüphane koleksiyonumuza eklendi.",
      category: "Koleksiyon",
      date: "2024-01-10",
      readTime: "2 dk",
      views: "15.2K",
      featured: false
    },
    {
      id: 4,
      title: "Araştırmacılar İçin Yeni Çalışma Alanları",
      excerpt: "Modern teknoloji ile donatılmış yeni araştırma salonları hizmete açıldı.",
      category: "Hizmet",
      date: "2024-01-08",
      readTime: "4 dk",
      views: "6.3K",
      featured: false
    },
    {
      id: 5,
      title: "Uluslararası Kütüphane İşbirliği Anlaşması",
      excerpt: "Avrupa'nın önde gelen kütüphaneleri ile dijital kaynak paylaşım anlaşması imzalandı.",
      category: "İşbirliği",
      date: "2024-01-05",
      readTime: "6 dk",
      views: "9.1K",
      featured: false
    },
    {
      id: 6,
      title: "Öğrenciler İçin Özel Eğitim Programları",
      excerpt: "Araştırma teknikleri ve kaynak kullanımı konularında ücretsiz eğitimler başlıyor.",
      category: "Eğitim",
      date: "2024-01-03",
      readTime: "3 dk",
      views: "11.8K",
      featured: false
    }
  ]

  const events = [
    {
      title: "Dijital Arşivcilik Semineri",
      date: "2024-01-25",
      time: "14:00",
      location: "Konferans Salonu",
      type: "Seminer"
    },
    {
      title: "Çocuklar İçin Hikaye Saati",
      date: "2024-01-27",
      time: "10:00",
      location: "Çocuk Kütüphanesi",
      type: "Etkinlik"
    },
    {
      title: "Araştırma Teknikleri Atölyesi",
      date: "2024-01-30",
      time: "13:00",
      location: "Eğitim Salonu",
      type: "Atölye"
    }
  ]

  const stats = [
    { icon: Eye, number: "2.5M+", label: "Aylık Ziyaretçi", color: "text-blue-500" },
    { icon: BookOpen, number: "150K+", label: "Aylık İndirme", color: "text-green-500" },
    { icon: Users, number: "25K+", label: "Aktif Üye", color: "text-purple-500" },
    { icon: Award, number: "500+", label: "Günlük Kayıt", color: "text-orange-500" },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(news.length / 3))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(news.length / 3)) % Math.ceil(news.length / 3))
  }

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-library-gold/10 text-library-gold px-4 py-2 rounded-full mb-4"
          >
            <Newspaper className="w-5 h-5" />
            <span className="font-semibold">Haberler & Etkinlikler</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Güncel
            <span className="gradient-text"> Gelişmeler</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Kütüphanemizden son haberler, etkinlikler ve duyurular. 
            Bilgi dünyasındaki gelişmeleri takip edin.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 mb-4`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main News Section */}
          <div className="lg:col-span-2">
            {/* Featured News */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-12"
            >
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer">
                <div className="relative h-64 lg:h-80 bg-gradient-to-br from-library-darkBlue to-blue-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-library-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Öne Çıkan
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-white">
                      <div className="flex items-center space-x-4 text-sm mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>15 Ocak 2024</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>5 dk okuma</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>12.5K</span>
                        </div>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold mb-3 group-hover:text-library-gold transition-colors">
                        {news[0].title}
                      </h3>
                      <p className="text-blue-100 text-lg">
                        {news[0].excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* News Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-800">Son Haberler</h3>
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevSlide}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-library-gold hover:text-white transition-all duration-300"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextSlide}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-library-gold hover:text-white transition-all duration-300"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {news.slice(1, 5).map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
                  >
                    <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 text-gray-700 px-2 py-1 rounded-full text-xs font-semibold">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-gray-500 text-sm mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(item.date).toLocaleDateString('tr-TR')}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.readTime}</span>
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-gray-800 mb-3 group-hover:text-library-gold transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {item.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-gray-500 text-sm">
                          <Eye className="w-4 h-4" />
                          <span>{item.views}</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center space-x-1 text-library-gold hover:text-yellow-600 font-semibold text-sm"
                        >
                          <span>Devamını Oku</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <Calendar className="w-6 h-6 text-library-gold mr-2" />
                Yaklaşan Etkinlikler
              </h3>
              
              <div className="space-y-4">
                {events.map((event, index) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="border-l-4 border-library-gold pl-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-library-gold bg-library-gold/10 px-2 py-1 rounded">
                        {event.type}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleDateString('tr-TR')}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">
                      {event.title}
                    </h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{event.time}</span>
                      <span>•</span>
                      <span>{event.location}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 bg-library-gold text-white py-3 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
              >
                Tüm Etkinlikleri Gör
              </motion.button>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="bg-gradient-to-br from-library-darkBlue to-blue-900 rounded-2xl p-6 text-white"
            >
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-library-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Bülten Aboneliği</h3>
                <p className="text-blue-200 text-sm mb-6">
                  Yeni haberler ve etkinliklerden haberdar olun
                </p>
                
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="E-posta adresiniz"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:border-library-gold focus:outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-library-gold text-library-darkBlue py-3 rounded-xl font-semibold hover:bg-yellow-400 transition-colors"
                  >
                    Abone Ol
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}