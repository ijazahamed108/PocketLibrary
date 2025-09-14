import { Suspense } from 'react'
import { Navigation } from '@/components/Navigation'
import { BrowseBooks } from '@/components/BrowseBooks'
import { searchAllPublicBooks } from '@/lib/api/public-books'

async function getBooksByCategory() {
  const categories = [
    { name: 'Fiction', query: 'fiction' },
    { name: 'Science', query: 'science' },
    { name: 'History', query: 'history' },
    { name: 'Biography', query: 'biography' },
    { name: 'Philosophy', query: 'philosophy' },
    { name: 'Poetry', query: 'poetry' },
    { name: 'Classic Literature', query: 'classic literature' },
    { name: 'Children', query: 'children books' }
  ]

  const booksByCategory = await Promise.allSettled(
    categories.map(async (category) => {
      const result = await searchAllPublicBooks('', category.query, 20)
      return {
        category: category.name,
        books: result.books
      }
    })
  )

  return booksByCategory
    .filter(result => result.status === 'fulfilled')
    .map(result => result.value)
    .filter(category => category.books.length > 0)
}

export default async function BrowsePage() {
  const booksByCategory = await getBooksByCategory()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Browse Free Books</h1>
          <p className="text-lg text-gray-600">
            Discover thousands of free books from Internet Archive, Project Gutenberg, and other public libraries
          </p>
        </div>

        <Suspense fallback={
          <div className="space-y-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {Array.from({ length: 10 }).map((_, j) => (
                    <div key={j} className="bg-gray-200 h-80 rounded-lg"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        }>
          <BrowseBooks booksByCategory={booksByCategory} />
        </Suspense>
      </main>
    </div>
  )
}