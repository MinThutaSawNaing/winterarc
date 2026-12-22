export interface PasswordValidationResult {
  valid: boolean
  error?: string
}

/**
 * Enforces strong passwords for all provisioned accounts:
 * - Minimum 12 characters (max 128)
 * - At least 1 uppercase letter, 1 lowercase letter, 1 digit, and 1 special character
 */
export function validateStrongPassword(password: string): PasswordValidationResult {
  if (typeof password !== 'string' || password.length < 12) {
    return { valid: false, error: 'Password must be at least 12 characters long.' }
  }
  if (password.length > 128) {
    return { valid: false, error: 'Password must be 128 characters or fewer.' }
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must include at least one uppercase letter (A-Z).' }
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'Password must include at least one lowercase letter (a-z).' }
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must include at least one number (0-9).' }
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      valid: false,
      error: 'Password must include at least one special character (e.g. !@#$%^&*).',
    }
  }
  return { valid: true }
}

/**
 * Generates a cryptographically strong 16-character password in browser or Node.
 */
export function generateStrongPassword(length = 16): string {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const lower = 'abcdefghijkmnopqrstuvwxyz'
  const digits = '23456789'
  const symbols = '!@#$%^&*-_=+'
  const all = upper + lower + digits + symbols

  const pick = (charset: string) => {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return charset[buf[0] % charset.length]
  }

  const chars = [pick(upper), pick(lower), pick(digits), pick(symbols)]
  while (chars.length < length) {
    chars.push(pick(all))
  }

  // Fisher-Yates shuffle with CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    const j = buf[0] % (i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}
