'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useDebounce } from '@/hooks/useDebounce'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [language, setLanguage] = useState(searchParams.get('language') || '')
  const [subject, setSubject] = useState(searchParams.get('subject') || '')
  const [showFilters, setShowFilters] = useState(false)
  
  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    if (debouncedQuery || language || subject) {
      const params = new URLSearchParams()
      if (debouncedQuery) params.set('q', debouncedQuery)
      if (language) params.set('language', language)
      if (subject) params.set('subject', subject)
      
      router.push(`/search?${params.toString()}`)
    }
  }, [debouncedQuery, language, subject, router])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search books, authors, subjects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-12 text-lg bg-white/90 backdrop-blur-sm border-gray-200 focus:border-purple-500 focus:ring-purple-500"
            />
          </div>
          
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            size="lg"
            className="h-12 px-4 bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-gray-50"
          >
            <FunnelIcon className="h-5 w-5" />
          </Button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-white/95 backdrop-blur-sm rounded-lg border border-gray-200 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full h-10 px-3 border border-gray-200 rounded-md bg-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">All Languages</option>
                  <option value="en">English</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="es">Spanish</option>
                  <option value="it">Italian</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-10 px-3 border border-gray-200 rounded-md bg-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="">All Subjects</option>
                  <option value="fiction">Fiction</option>
                  <option value="history">History</option>
                  <option value="science">Science</option>
                  <option value="philosophy">Philosophy</option>
                  <option value="biography">Biography</option>
                  <option value="poetry">Poetry</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}