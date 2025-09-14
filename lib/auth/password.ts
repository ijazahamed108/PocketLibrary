import CryptoJS from 'crypto-js'

// Client-side password hashing for secure transmission
export function hashPasswordClient(password: string): string {
  // Use SHA-256 for client-side hashing before transmission
  // This is NOT for storage - server will still use bcrypt
  const salt = process.env.NEXT_PUBLIC_PASSWORD_SALT || 'pocket-library-salt-2024'
  return CryptoJS.SHA256(password + salt).toString()
}

// Server-side password verification helper
export function verifyClientHash(password: string, clientHash: string): boolean {
  const salt = process.env.NEXT_PUBLIC_PASSWORD_SALT || 'pocket-library-salt-2024'
  const expectedHash = CryptoJS.SHA256(password + salt).toString()
  return expectedHash === clientHash
}