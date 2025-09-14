import { Suspense } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { FeaturedSection } from '@/components/FeaturedSection'
import { OfflineBooksSection } from '@/components/OfflineBooksSection'
import { searchAllPublicBooks } from '@/lib/api/public-books'

async function getFeaturedBooks() {
  try {
    const result = await searchAllPublicBooks('classic literature', '', 24)
    return result.books
  } catch (error) {
    console.error('Error fetching featured books:', error)
    return []
  }
}

export default async function HomePage() {
  const featuredBooks = await getFeaturedBooks()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navigation />
      <main>
        <Hero />
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <SearchBar />
          </div>
          
          {/* Offline Books Section */}
          <div id="offline-books" className="mb-16">
            <OfflineBooksSection />
          </div>
          
          {/* Featured Online Books */}
          <div id="featured-books">
            <FeaturedSection books={featuredBooks} />
          </div>
        </div>
      </main>
    </div>
  )
}