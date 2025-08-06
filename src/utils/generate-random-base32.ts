import crypto from 'crypto'
import { encode } from 'hi-base32'

/** * Generates a random Base32 encoded string.
 * The generated string is 24 characters long and consists of alphanumeric characters.
 * It uses crypto.randomBytes to generate a random buffer, which is then encoded to Base32.
 * @returns {string} - A random Base32 encoded string of length 24.
 */
export const generateRandomBase32 = () => {
  const buffer = crypto.randomBytes(15)
  const base32 = encode(buffer).replace(/=/g, '').substring(0, 24)
  return base32
}
