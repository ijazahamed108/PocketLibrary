import { Book, SearchFilters } from '@/types'

interface GutenbergBook {
  id: number
  title: string
  authors: Array<{ name: string }>
  subjects: string[]
  languages: string[]
  formats: Record<string, string>
}

interface GutenbergResponse {
  results: GutenbergBook[]
  count: number
  next?: string
  previous?: string
}

export async function searchGutenberg(
  query: string,
  filters: SearchFilters = {}
): Promise<{ books: Book[], total: number }> {
  const { page = 1, limit = 20, language, subject } = filters
  
  const params = new URLSearchParams({
    search: query,
    page: page.toString()
  })
  
  if (language) params.append('languages', language)
  if (subject) params.append('topic', subject)
  
  const response = await fetch(
    `https://gutendex.com/books?${params}`,
    { next: { revalidate: 3600 } }
  )
  
  if (!response.ok) throw new Error('Gutenberg API error')
  
  const data: GutenbergResponse = await response.json()
  
  const books: Book[] = data.results.slice(0, limit).map(book => ({
    gutenbergId: book.id,
    title: book.title,
    authors: book.authors.map(a => a.name),
    subjects: book.subjects,
    languages: book.languages,
    downloadUrl: book.formats['text/html'] || book.formats['application/epub+zip'],
    source: 'gutenberg' as const,
    createdAt: new Date(),
    updatedAt: new Date()
  }))
  
  return { books, total: data.count }
}

export async function getGutenbergBook(id: number): Promise<Book | null> {
  try {
    const response = await fetch(
      `https://gutendex.com/books/${id}`,
      { next: { revalidate: 86400 } }
    )
    
    if (!response.ok) return null
    
    const book: GutenbergBook = await response.json()
    
    return {
      gutenbergId: book.id,
      title: book.title,
      authors: book.authors.map(a => a.name),
      subjects: book.subjects,
      languages: book.languages,
      downloadUrl: book.formats['text/html'] || book.formats['application/epub+zip'],
      source: 'gutenberg',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  } catch {
    return null
  }
}