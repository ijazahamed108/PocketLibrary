'use client'

import { motion } from 'framer-motion'
import { BookGrid } from '@/components/BookGrid'
import { Book } from '@/types'

interface FeaturedSectionProps {
  books: Book[]
}

export function FeaturedSection({ books }: FeaturedSectionProps) {
  return (
    <section id="featured-books" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Featured Books
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our curated selection of popular and classic books from around the world
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <BookGrid books={books} />
      </motion.div>
    </section>
  )
}