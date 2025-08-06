import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken'

/** * Generates a JWT token with the given payload, secret, and expiration time.
 * @param {string | Buffer | object} payload - The data to be encoded in the token.
 * @param {Secret} secret - The secret key used to sign the token.
 * @param {string} expiresTime - The expiration time for the token (e.g., '1h', '2d').
 * @returns {string} - The generated JWT token.
 */
const generateJwtToken = (
  payload: string | Buffer | object,
  secret: Secret,
  expiresTime: string,
): string => {
  return jwt.sign(payload, secret, { expiresIn: expiresTime } as SignOptions)
}

/** * Verifies a JWT token and returns the decoded payload.
 * @param {string} token - The JWT token to be verified.
 * @param {Secret} secret - The secret key used to verify the token.
 * @returns {JwtPayload} - The decoded payload of the token.
 * @throws Will throw an error if the token is invalid or expired.
 */
const verifyToken = (token: string, secret: Secret): JwtPayload => {
  return jwt.verify(token, secret) as JwtPayload
}

export const JwtHelpers = {
  generateJwtToken,
  verifyToken,
}
