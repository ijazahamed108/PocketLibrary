# Pocket Library

A production-ready digital library application built with Next.js 14+, TypeScript, and MongoDB. Discover and read thousands of free books from Open Library and Project Gutenberg.

## Features

- **Authentication & Authorization**: NextAuth.js with JWT sessions, role-based access control
- **Book Discovery**: Integration with Open Library and Project Gutenberg APIs
- **Search & Filters**: Debounced search with language and subject filters
- **User Library**: Like, bookmark, and track reading progress
- **Analytics**: Vercel Web Analytics + custom metrics tracking
- **Admin Dashboard**: System statistics and user activity metrics
- **Responsive Design**: Mobile-first UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Database**: MongoDB with official Node.js driver
- **Authentication**: NextAuth.js with MongoDB adapter
- **Styling**: Tailwind CSS
- **Analytics**: Vercel Web Analytics
- **External APIs**: Open Library, Project Gutenberg (Gutendex)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB instance (local or cloud)
- Optional: Google OAuth credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pocket-library
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=pocket-library
GOOGLE_ID=your-google-client-id (optional)
GOOGLE_SECRET=your-google-client-secret (optional)
```

4. Seed the database:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Demo Accounts

After seeding, you can use these accounts:

- **Admin**: admin@pocketlibrary.com / admin123
- **User**: user@pocketlibrary.com / user123

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── (admin)/           # Admin-only pages
│   ├── (auth)/            # Authentication pages
│   ├── (user)/            # User-protected pages
│   ├── api/               # API routes
│   └── books/             # Book detail pages
├── components/            # Reusable UI components
├── lib/                   # Utilities and services
│   ├── api/              # External API clients
│   ├── auth/             # Authentication configuration
│   └── services/         # Database services
├── types/                 # TypeScript type definitions
├── hooks/                 # Custom React hooks
└── scripts/              # Database seeding and utilities
```

## API Integration

### Open Library
- Search API for book discovery
- Cover images via covers.openlibrary.org
- Metadata caching for performance

### Project Gutenberg (Gutendex)
- Public domain books
- Full-text download links
- Subject and language filtering

## Database Schema

### Collections
- `users` - User accounts and roles
- `books` - Cached book metadata
- `likes` - User book likes
- `bookmarks` - User bookmarks with page/location
- `readingProgress` - Reading progress tracking
- `metrics` - Custom analytics events

### Indexes
- Optimized for user queries and book searches
- Composite indexes for user interactions
- Text search indexes for book discovery

## Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Environment Variables for Production
```env
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret
MONGODB_URI=your-mongodb-connection-string
MONGODB_DB=pocket-library
```

## Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run seed` - Seed database with demo data

### Testing
```bash
npm run test
npm run test:watch
```

## Performance Optimizations

- **ISR Caching**: Static regeneration for book pages
- **Database Indexes**: Optimized queries
- **Connection Pooling**: Efficient MongoDB connections
- **Image Optimization**: Next.js Image component
- **API Rate Limiting**: Prevents external API abuse

## Security Features

- **JWT Sessions**: Secure authentication
- **Password Hashing**: bcrypt for user passwords
- **RBAC Middleware**: Role-based route protection
- **Input Validation**: Server-side validation
- **CORS Protection**: Next.js built-in security

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

Admin: mailto:admin@pocketlibrary.com / admin123

User: mailto:user@pocketlibrary.com / user123