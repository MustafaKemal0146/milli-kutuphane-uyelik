'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  BookOpen, 
  Scroll, 
  Image, 
  Music, 
  Video, 
  Archive,
  Star,
  Clock,
  Globe,
  Award,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart
} from 'lucide-react'

export default function Collections() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCollection, setActiveCollection] = useState(0)

  const collections = [
    {
      icon: BookOpen,
      title: "Kitap Koleksiyonu",
      count: "4.2M+",
      description: "Türkiye'nin en kapsamlı kitap arşivi",
      highlights: ["Osmanlı dönemi eserleri", "Modern Türk edebiyatı", "Çeviri eserler", "Bilimsel yayınlar"],
      image: "/api/placeholder/600/400",
      color: "from-blue-500 to-blue-600",
      stats: { rare: "50K+", languages: "150+", centuries: "8" }
    },
    {
      icon: Scroll,
      title: "Nadir Eserler",
      count: "75K+",
      description: "Benzersiz el yazmaları ve nadir basımlar",
      highlights: ["El yazması Kuran-ı Kerimler", "Osmanlı fermanları", "Minyatür sanatı", "Antik haritalar"],
      image: "/api/placeholder/600/400",
      color: "from-amber-500 to-amber-600",
      stats: { manuscripts: "25K+", maps: "5K+", miniatures: "3K+" }
    },
    {
      icon: Archive,
      title: "Süreli Yayınlar",
      count: "2.1M+",
      description: "Dergi, gazete ve akademik yayınlar",
      highlights: ["Tarihi gazeteler", "Akademik dergiler", "Popüler yayınlar", "Uluslararası süreli yayınlar"],
      image: "/api/placeholder/600/400",
      color: "from-green-500 to-green-600",
      stats: { newspapers: "500K+", journals: "1.2M+", international: "400K+" }
    },
    {
      icon: Image,
      title: "Görsel Arşiv",
      count: "1.8M+",
      description: "Fotoğraf, poster ve görsel materyaller",
      highlights: ["Tarihi fotoğraflar", "Sanat eserleri", "Posterler", "Kartpostallar"],
      image: "/api/placeholder/600/400",
      color: "from-purple-500 to-purple-600",
      stats: { photos: "1M+", artworks: "500K+", posters: "300K+" }
    },
    {
      icon: Music,
      title: "Ses Arşivi",
      count: "850K+",
      description: "Müzik, konuşma ve ses kayıtları",
      highlights: ["Türk halk müziği", "Klasik müzik", "Tarihi konuşmalar", "Radyo programları"],
      image: "/api/placeholder/600/400",
      color: "from-red-500 to-red-600",
      stats: { music: "600K+", speeches: "150K+", radio: "100K+" }
    },
    {
      icon: Video,
      title: "Video Koleksiyonu",
      count: "120K+",
      description: "Belgesel, film ve video kayıtları",
      highlights: ["Türk sineması", "Belgeseller", "Eğitim videoları", "Kültürel etkinlikler"],
      image: "/api/placeholder/600/400",
      color: "from-indigo-500 to-indigo-600",
      stats: { films: "50K+", documentaries: "40K+", educational: "30K+" }
    }
  ]

  const featuredItems = [
    {
      title: "Evliya Çelebi Seyahatnamesi",
      type: "El Yazması",
      year: "17. Yüzyıl",
      views: "125K",
      likes: "8.2K",
      image: "/api/placeholder/300/200"
    },
    {
      title: "İlk Türkçe Gazete - Takvim-i Vekayi",
      type: "Tarihi Gazete",
      year: "1831",
      views: "89K",
      likes: "5.7K",
      image: "/api/placeholder/300/200"
    },
    {
      title: "Atatürk'ün Nutuk Ses Kaydı",
      type: "Ses Kaydı",
      year: "1927",
      views: "234K",
      likes: "15.3K",
      image: "/api/placeholder/300/200"
    }
  ]

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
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
            <Archive className="w-5 h-5" />
            <span className="font-semibold">Koleksiyonumuz</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Zengin
            <span className="gradient-text"> Koleksiyonlar</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Yüzyıllar boyunca biriktirilen bilgi hazinesi, modern teknoloji ile 
            araştırmacıların hizmetinde.
          </p>
        </motion.div>

        {/* Collection Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {collections.map((collection, index) => {
            const IconComponent = collection.icon;
            return (
              <motion.button
                key={collection.title}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCollection(index)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCollection === index
                    ? 'bg-library-gold text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="hidden sm:inline">{collection.title}</span>
                <span className="text-sm opacity-75">{collection.count}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Active Collection Display */}
        <motion.div
          key={activeCollection}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden mb-16"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Content */}
            <div className="p-8 lg:p-12">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${collections[activeCollection].color} mb-6`}>
                {React.createElement(collections[activeCollection].icon, { className: "w-8 h-8 text-white" })}
              </div>

              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                {collections[activeCollection].title}
              </h3>

              <p className="text-xl text-gray-600 mb-6">
                {collections[activeCollection].description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {Object.entries(collections[activeCollection].stats).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold text-library-gold mb-1">{value}</div>
                    <div className="text-sm text-gray-500 capitalize">{key}</div>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">Öne Çıkan İçerikler:</h4>
                <ul className="space-y-2">
                  {collections[activeCollection].highlights.map((highlight, index) => (
                    <motion.li
                      key={highlight}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <Star className="w-4 h-4 text-library-gold" />
                      <span className="text-gray-600">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`bg-gradient-to-r ${collections[activeCollection].color} text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300`}
              >
                Koleksiyonu İncele
              </motion.button>
            </div>

            {/* Image */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 min-h-[400px] lg:min-h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-800">Toplam İçerik</div>
                      <div className="text-2xl font-bold text-library-gold">
                        {collections[activeCollection].count}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Son Güncelleme</div>
                      <div className="font-semibold text-gray-800">Bugün</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured Items */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Öne Çıkan Eserler</h3>
            <p className="text-gray-600">Koleksiyonumuzdan seçilmiş değerli eserler</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div className="bg-library-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.type}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-4 text-white text-sm">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{item.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4" />
                        <span>{item.likes}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="font-bold text-gray-800 mb-2 group-hover:text-library-gold transition-colors">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{item.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-library-darkBlue to-blue-900 rounded-3xl p-8 lg:p-12 text-white">
            <div className="flex items-center justify-center mb-4">
              <Globe className="w-8 h-8 text-library-gold mr-3" />
              <span className="text-library-gold font-semibold text-lg">Dijital Erişim</span>
            </div>
            
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Koleksiyonlarımızı Keşfedin
            </h3>
            
            <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
              Milyonlarca eser arasından aradığınızı bulun. Gelişmiş arama ve filtreleme 
              özellikleri ile araştırmanızı hızlandırın.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-library-gold text-library-darkBlue px-8 py-4 rounded-xl font-semibold hover:bg-yellow-400 transition-all duration-300"
              >
                Koleksiyonları Keşfet
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-library-darkBlue transition-all duration-300"
              >
                Gelişmiş Arama
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}