'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { BookOpenIcon, UserIcon, Cog6ToothIcon, HomeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

export function Navigation() {
  const { data: session } = useSession()

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/95 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg group-hover:scale-105 transition-transform">
              <BookOpenIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Pocket Library
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/">
              <Button variant="ghost" className="flex items-center space-x-2">
                <HomeIcon className="h-4 w-4" />
                <span>Home</span>
              </Button>
            </Link>
            
            <Link href="/browse">
              <Button variant="ghost" className="flex items-center space-x-2">
                <MagnifyingGlassIcon className="h-4 w-4" />
                <span>Browse Books</span>
              </Button>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Link href="/library">
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <UserIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">My Library</span>
                  </Button>
                </Link>
                
                {session.user.role === 'admin' && (
                  <div className="relative group">
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <Cog6ToothIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">Admin</span>
                    </Button>
                    
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-1">
                        <Link href="/admin/users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          User Management
                        </Link>
                        <Link href="/admin/books" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          Book Management
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:block">
                    <span className="text-sm text-gray-600">Hi, {session.user.name}</span>
                  </div>
                  <Button
                    onClick={() => signOut()}
                    variant="outline"
                    size="sm"
                  >
                    Sign Out
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/login">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}