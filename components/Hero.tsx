'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { BookOpenIcon, SparklesIcon, GlobeAltIcon } from '@heroicons/react/24/outline'

export function Hero() {
  const router = useRouter()

  const handleStartReading = () => {
    const featuredSection = document.querySelector('#featured-books')
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleBrowseCollection = () => {
    router.push('/browse')
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 py-20 sm:py-32">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative container mx-auto px-4">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Your Digital
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Library
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Discover thousands of free books from Open Library and Project Gutenberg. 
              Read, bookmark, and build your personal collection.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            <div className="flex items-center space-x-3 text-white/90">
              <BookOpenIcon className="h-8 w-8" />
              <span className="text-lg font-medium">Free Books</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <SparklesIcon className="h-8 w-8" />
              <span className="text-lg font-medium">Personal Library</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <GlobeAltIcon className="h-8 w-8" />
              <span className="text-lg font-medium">Global Access</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={handleStartReading}
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Reading
            </button>
            <button 
              onClick={handleBrowseCollection}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-colors"
            >
              Browse Collection
            </button>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}