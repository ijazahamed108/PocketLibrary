import { authOptions } from '@/lib/auth/config'

describe('Authentication Configuration', () => {
  it('should have required providers', () => {
    expect(authOptions.providers).toBeDefined()
    expect(authOptions.providers.length).toBeGreaterThan(0)
  })

  it('should use JWT strategy', () => {
    expect(authOptions.session?.strategy).toBe('jwt')
  })

  it('should have custom sign-in page', () => {
    expect(authOptions.pages?.signIn).toBe('/login')
  })

  it('should have JWT callback', () => {
    expect(authOptions.callbacks?.jwt).toBeDefined()
  })

  it('should have session callback', () => {
    expect(authOptions.callbacks?.session).toBeDefined()
  })
})