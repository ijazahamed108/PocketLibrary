import { Suspense } from 'react'
import { Navigation } from '@/components/Navigation'
import { SearchBar } from '@/components/SearchBar'
import { BookGrid } from '@/components/BookGrid'
import { Pagination } from '@/components/Pagination'
import { searchOpenLibrary } from '@/lib/api/openlibrary'
import { searchGutenberg } from '@/lib/api/gutenberg'
import { SearchFilters } from '@/types'

interface SearchPageProps {
  searchParams: {
    q?: string
    language?: string
    subject?: string
    page?: string
  }
}

async function searchBooks(query: string, filters: SearchFilters) {
  if (!query) return { books: [], total: 0 }

  try {
    const [openLibraryResult, gutenbergResult] = await Promise.allSettled([
      searchOpenLibrary(query, filters),
      searchGutenberg(query, filters)
    ])

    const books = [
      ...(openLibraryResult.status === 'fulfilled' ? openLibraryResult.value.books : []),
      ...(gutenbergResult.status === 'fulfilled' ? gutenbergResult.value.books : [])
    ]

    const total = 
      (openLibraryResult.status === 'fulfilled' ? openLibraryResult.value.total : 0) +
      (gutenbergResult.status === 'fulfilled' ? gutenbergResult.value.total : 0)

    return { books: books.slice(0, filters.limit || 20), total }
  } catch (error) {
    console.error('Search error:', error)
    return { books: [], total: 0 }
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || ''
  const page = parseInt(searchParams.page || '1')
  const limit = 20

  const filters: SearchFilters = {
    language: searchParams.language,
    subject: searchParams.subject,
    page,
    limit
  }

  const { books, total } = await searchBooks(query, filters)
  const totalPages = Math.ceil(total / limit)

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Search Results</h1>
          <Suspense fallback={<div>Loading search...</div>}>
            <SearchBar />
          </Suspense>
        </div>

        {query && (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Found {total} results for "{query}"
              </p>
            </div>

            <Suspense fallback={<div>Loading results...</div>}>
              <BookGrid books={books} />
            </Suspense>

            {totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  baseUrl="/search"
                  searchParams={searchParams}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}