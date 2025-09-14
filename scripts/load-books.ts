import { config } from 'dotenv'
import { resolve } from 'path'

config({ path: resolve(process.cwd(), '.env.local') })

import { searchOpenLibrary } from '../lib/api/openlibrary'
import { searchGutenberg } from '../lib/api/gutenberg'
import { MongoClient } from 'mongodb'

const DB_NAME = process.env.MONGODB_DB || 'pocket-library'

async function loadBooks() {
  let client: MongoClient | null = null
  
  try {
    console.log('📚 Loading books from Open Library and Project Gutenberg...')
    
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI not found in .env.local')
    }

    client = new MongoClient(process.env.MONGODB_URI)
    await client.connect()
    const db = client.db(DB_NAME)

    const categories = [
      'fiction',
      'science',
      'history',
      'philosophy',
      'biography',
      'poetry',
      'adventure',
      'mystery',
      'romance',
      'fantasy'
    ]

    let totalBooks = 0

    for (const category of categories) {
      console.log(`\n🔍 Fetching ${category} books...`)
      
      try {
        // Get books from Open Library
        const openLibraryResult = await searchOpenLibrary(category, { limit: 10 })
        console.log(`  📖 Found ${openLibraryResult.books.length} Open Library books`)
        
        for (const book of openLibraryResult.books) {
          try {
            await db.collection('books').findOneAndUpdate(
              { olid: book.olid },
              { 
                $set: {
                  ...book,
                  category,
                  updatedAt: new Date()
                },
                $setOnInsert: {
                  createdAt: new Date()
                }
              },
              { upsert: true }
            )
            totalBooks++
          } catch (error) {
            console.log(`    ⚠️ Error saving book: ${book.title}`)
          }
        }

        // Get books from Project Gutenberg
        const gutenbergResult = await searchGutenberg(category, { limit: 10 })
        console.log(`  📚 Found ${gutenbergResult.books.length} Gutenberg books`)
        
        for (const book of gutenbergResult.books) {
          try {
            await db.collection('books').findOneAndUpdate(
              { gutenbergId: book.gutenbergId },
              { 
                $set: {
                  ...book,
                  category,
                  updatedAt: new Date()
                },
                $setOnInsert: {
                  createdAt: new Date()
                }
              },
              { upsert: true }
            )
            totalBooks++
          } catch (error) {
            console.log(`    ⚠️ Error saving book: ${book.title}`)
          }
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000))
        
      } catch (error) {
        console.log(`  ❌ Error fetching ${category} books:`, error)
      }
    }

    // Get some popular classics
    console.log('\n📖 Loading popular classics...')
    const classics = [
      'pride and prejudice',
      'great gatsby',
      'to kill a mockingbird',
      'jane eyre',
      'wuthering heights',
      'moby dick',
      'war and peace',
      'anna karenina',
      'the odyssey',
      'hamlet'
    ]

    for (const classic of classics) {
      try {
        const result = await searchOpenLibrary(classic, { limit: 1 })
        if (result.books.length > 0) {
          const book = result.books[0]
          await db.collection('books').findOneAndUpdate(
            { olid: book.olid },
            { 
              $set: {
                ...book,
                category: 'classics',
                featured: true,
                updatedAt: new Date()
              },
              $setOnInsert: {
                createdAt: new Date()
              }
            },
            { upsert: true }
          )
          totalBooks++
          console.log(`  ✅ Added: ${book.title}`)
        }
        
        await new Promise(resolve => setTimeout(resolve, 500))
      } catch (error) {
        console.log(`  ⚠️ Error loading ${classic}`)
      }
    }

    console.log(`\n🎉 Successfully loaded ${totalBooks} books into the database!`)
    console.log('\n📊 Books by category:')
    
    const booksByCategory = await db.collection('books').aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]).toArray()

    booksByCategory.forEach(cat => {
      console.log(`  ${cat._id}: ${cat.count} books`)
    })

  } catch (error) {
    console.error('❌ Error loading books:', error)
    process.exit(1)
  } finally {
    if (client) {
      await client.close()
    }
  }
}

loadBooks()