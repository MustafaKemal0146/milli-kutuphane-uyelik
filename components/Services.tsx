'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Search, 
  BookOpen, 
  Database, 
  Users, 
  Download, 
  Headphones,
  Globe,
  FileText,
  Calendar,
  Award,
  Zap,
  Shield
} from 'lucide-react'

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      icon: Search,
      title: "Katalog Tarama (KÂŞİF)",
      description: "Milyonlarca kaynakta gelişmiş arama imkanları",
      features: ["AI destekli arama", "Gelişmiş filtreler", "Anında sonuçlar"],
      color: "from-blue-500 to-blue-600",
      delay: 0.1
    },
    {
      icon: BookOpen,
      title: "Dijital Kütüphane",
      description: "Dijital koleksiyonlara 7/24 erişim",
      features: ["E-kitaplar", "Dijital dergiler", "Multimedya içerik"],
      color: "from-green-500 to-green-600",
      delay: 0.2
    },
    {
      icon: Database,
      title: "E-Veritabanları",
      description: "Akademik ve bilimsel veritabanları",
      features: ["Akademik makaleler", "Tez arşivi", "Bilimsel yayınlar"],
      color: "from-purple-500 to-purple-600",
      delay: 0.3
    },
    {
      icon: Headphones,
      title: "Konuşan Kitaplık",
      description: "Görme engelliler için sesli kitap hizmeti",
      features: ["Sesli kitaplar", "Braille metinler", "Özel yazılımlar"],
      color: "from-orange-500 to-orange-600",
      delay: 0.4
    },
    {
      icon: FileText,
      title: "Makaleler Bibliyografyası",
      description: "Türkiye'de yayınlanan makalelerin kapsamlı arşivi",
      features: ["Makale arşivi", "Yazar indeksi", "Konu taraması"],
      color: "from-red-500 to-red-600",
      delay: 0.5
    },
    {
      icon: Globe,
      title: "EYDeS Sistemi",
      description: "Elektronik yayınları derleme sistemi",
      features: ["Dijital derleme", "Otomatik arşivleme", "Metadata yönetimi"],
      color: "from-indigo-500 to-indigo-600",
      delay: 0.6
    }
  ]

  const stats = [
    { icon: BookOpen, number: "4.2M+", label: "Kitap", color: "text-blue-500" },
    { icon: Users, number: "500K+", label: "Aktif Kullanıcı", color: "text-green-500" },
    { icon: Database, number: "150+", label: "Veritabanı", color: "text-purple-500" },
    { icon: Download, number: "2M+", label: "Dijital İndirme", color: "text-orange-500" },
  ]

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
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
            <Zap className="w-5 h-5" />
            <span className="font-semibold">Hizmetlerimiz</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Modern Kütüphane
            <span className="gradient-text"> Hizmetleri</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Teknoloji ile buluşan geleneksel kütüphanecilik anlayışımızla, 
            araştırmacılara ve öğrencilere en iyi hizmeti sunuyoruz.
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

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: service.delay }}
              whileHover={{ 
                scale: 1.02, 
                y: -10,
                boxShadow: "0 25px 50px rgba(0,0,0,0.1)"
              }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group cursor-pointer"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} mb-6 group-hover:shadow-lg transition-all duration-300`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-library-gold transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: service.delay + 0.1 + featureIndex * 0.1 }}
                    className="flex items-center space-x-2 text-gray-600"
                  >
                    <div className="w-1.5 h-1.5 bg-library-gold rounded-full" />
                    <span className="text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:from-library-gold hover:to-yellow-500 hover:text-white transition-all duration-300 group-hover:shadow-md"
              >
                Hizmeti Keşfet
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-library-darkBlue to-blue-900 rounded-3xl p-8 lg:p-12 text-white">
            <div className="flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-library-gold mr-3" />
              <span className="text-library-gold font-semibold text-lg">Güvenli & Hızlı</span>
            </div>
            
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Tüm Hizmetlere Tek Hesapla Erişim
            </h3>
            
            <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
              Milli Kütüphane üyeliği ile tüm dijital hizmetlerimizden yararlanabilir, 
              araştırmalarınızı hızlandırabilir ve bilgiye anında erişebilirsiniz.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-library-gold text-library-darkBlue px-8 py-4 rounded-xl font-semibold hover:bg-yellow-400 transition-all duration-300"
              >
                Ücretsiz Üye Ol
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-library-darkBlue transition-all duration-300"
              >
                Hizmetleri İncele
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}