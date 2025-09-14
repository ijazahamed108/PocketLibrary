'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookGrid } from '@/components/BookGrid'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'
import { Book } from '@/types'

interface BooksByCategory {
  category: string
  books: Book[]
}

interface BrowseBooksProps {
  booksByCategory: BooksByCategory[]
}

export function BrowseBooks({ booksByCategory }: BrowseBooksProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const allBooks = booksByCategory.flatMap(cat => cat.books)
  const categories = ['All', ...booksByCategory.map(cat => cat.category)]

  const filteredBooks = selectedCategory === 'All' 
    ? allBooks.filter(book => 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : booksByCategory
        .find(cat => cat.category === selectedCategory)?.books
        .filter(book => 
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase()))
        ) || []

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search books, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className="h-12 px-6"
          >
            <FunnelIcon className="h-5 w-5 mr-2" />
            Filters
          </Button>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              className={selectedCategory === category 
                ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" 
                : ""
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            {selectedCategory === 'All' ? 'All Books' : selectedCategory}
          </h2>
          <span className="text-gray-500">
            {filteredBooks.length} books found
          </span>
        </div>

        <motion.div
          key={selectedCategory + searchQuery}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BookGrid books={filteredBooks} />
        </motion.div>
      </div>

      {/* Category Sections (when showing all) */}
      {selectedCategory === 'All' && !searchQuery && (
        <div className="space-y-12">
          {booksByCategory.map((categoryData, index) => (
            <motion.section
              key={categoryData.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {categoryData.category}
                </h3>
                <Button
                  onClick={() => setSelectedCategory(categoryData.category)}
                  variant="ghost"
                  className="text-purple-600 hover:text-purple-700"
                >
                  View All →
                </Button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {categoryData.books.slice(0, 10).map((book, bookIndex) => (
                  <motion.div
                    key={book.olid || book.gutenbergId}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: bookIndex * 0.05 }}
                  >
                    <BookCard book={book} compact />
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      )}
    </div>
  )
}

// Compact book card for category sections
function BookCard({ book, compact = false }: { book: Book; compact?: boolean }) {
  const getBookUrl = () => {
    if (book.source === 'gutenberg' && book.downloadUrl) {
      return book.downloadUrl
    }
    if (book.olid) {
      return `https://openlibrary.org/works/${book.olid}`
    }
    return '#'
  }

  const openBook = () => {
    const url = getBookUrl()
    if (url !== '#') {
      window.open(url, '_blank')
    }
  }

  return (
    <div 
      onClick={openBook}
      className="group cursor-pointer bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      <div className={`relative ${compact ? 'h-48' : 'h-64'} bg-gradient-to-br from-gray-100 to-gray-200`}>
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-gray-400 text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-gray-300 rounded"></div>
              <div className="text-xs">No Cover</div>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
      </div>
      
      <div className="p-3">
        <h4 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">
          {book.title}
        </h4>
        <p className="text-xs text-gray-600 line-clamp-1">
          {book.authors.slice(0, 1).join(', ')}
        </p>
      </div>
    </div>
  )
}