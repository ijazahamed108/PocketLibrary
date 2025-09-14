import { searchOpenLibrary } from '@/lib/api/openlibrary'
import { searchGutenberg } from '@/lib/api/gutenberg'

// Mock fetch for testing
global.fetch = jest.fn()

describe('API Clients', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('OpenLibrary API', () => {
    it('should search books successfully', async () => {
      const mockResponse = {
        docs: [
          {
            key: '/works/OL123W',
            title: 'Test Book',
            author_name: ['Test Author'],
            subject: ['Fiction'],
            language: ['en'],
            cover_i: 123
          }
        ],
        numFound: 1,
        start: 0
      }

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      })

      const result = await searchOpenLibrary('test')
      
      expect(result.books).toHaveLength(1)
      expect(result.books[0].title).toBe('Test Book')
      expect(result.books[0].source).toBe('openlibrary')
    })
  })

  describe('Gutenberg API', () => {
    it('should search books successfully', async () => {
      const mockResponse = {
        results: [
          {
            id: 123,
            title: 'Test Book',
            authors: [{ name: 'Test Author' }],
            subjects: ['Fiction'],
            languages: ['en'],
            formats: { 'text/html': 'http://example.com/book.html' }
          }
        ],
        count: 1
      }

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      })

      const result = await searchGutenberg('test')
      
      expect(result.books).toHaveLength(1)
      expect(result.books[0].title).toBe('Test Book')
      expect(result.books[0].source).toBe('gutenberg')
    })
  })
})