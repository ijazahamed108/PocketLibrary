import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl
    const token = req.nextauth.token

    // Admin routes protection
    if (pathname.startsWith('/admin')) {
      if (!token || token.role !== 'admin') {
        return NextResponse.redirect(new URL('/login', req.url))
      }
    }

    // Protected user routes
    if (pathname.startsWith('/library')) {
      if (!token) {
        return NextResponse.redirect(new URL('/login', req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl
        
        // Allow public routes
        if (pathname === '/' || pathname.startsWith('/books') || pathname === '/login') {
          return true
        }
        
        // Require authentication for protected routes
        return !!token
      }
    }
  }
)

export const config = {
  matcher: ['/admin/:path*', '/library/:path*']
}