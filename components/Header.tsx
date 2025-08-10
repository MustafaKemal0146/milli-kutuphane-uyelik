'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Search, Menu, X, Globe, BookOpen, Users, Database, Phone } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Ana Sayfa', href: '#', icon: BookOpen },
    { name: 'Hakkımızda', href: '#about', icon: Users },
    { name: 'Hizmetlerimiz', href: '#services', icon: Database },
    { name: 'Koleksiyonumuz', href: '#collections', icon: BookOpen },
    { name: 'Üyelik', href: '#membership', icon: Users },
    { name: 'İletişim', href: '#contact', icon: Phone },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-library-darkBlue text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📞 +90 312 212 34 00</span>
            <span>✉️ info@mkutup.gov.tr</span>
          </div>
          <div className="flex items-center space-x-2">
            <Globe className="w-4 h-4" />
            <select className="bg-transparent border-none text-white">
              <option value="tr">TR</option>
              <option value="en">EN</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-library-gold to-yellow-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                Milli Kütüphane
              </h1>
              <p className={`text-sm ${isScrolled ? 'text-gray-600' : 'text-blue-200'}`}>
                National Library of Turkey
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-library-gold hover:bg-library-gold/10' 
                    : 'text-white hover:text-library-gold hover:bg-white/10'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </motion.a>
            ))}
          </nav>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:flex items-center space-x-4"
          >
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                isScrolled ? 'text-gray-400' : 'text-blue-300'
              }`} />
              <input
                type="text"
                placeholder="Milyonlarca kaynakta ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-10 pr-4 py-2 rounded-lg border transition-all duration-300 ${
                  isScrolled 
                    ? 'bg-white border-gray-300 text-gray-800 focus:border-library-gold' 
                    : 'bg-white/20 border-white/30 text-white placeholder-blue-200 focus:border-library-gold'
                }`}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-library-gold text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Ara
            </motion.button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: isMobileMenuOpen ? 1 : 0, 
          height: isMobileMenuOpen ? 'auto' : 0 
        }}
        transition={{ duration: 0.3 }}
        className="lg:hidden bg-white shadow-lg border-t overflow-hidden"
      >
        <div className="container mx-auto px-4 py-4">
          {/* Mobile Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Milyonlarca kaynakta ara..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-library-gold"
              />
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="space-y-2">
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 hover:text-library-gold hover:bg-library-gold/10 rounded-lg transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </motion.a>
            ))}
          </nav>
        </div>
      </motion.div>
    </motion.header>
  )
}