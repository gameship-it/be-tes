import dotenv from 'dotenv'
import path from 'path'

// Try to load .env.local for local development, but don't fail if it doesn't exist
try {
  dotenv.config({
    path: path.join(process.cwd(), '.env.local'),
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch (error) {
  // In production (Vercel), environment variables are set directly
  console.log('No .env.local file found, using environment variables')
}

export default {
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  db: {
    uri: process.env.DB_URI,
    name: process.env.DB_NAME,
  },
  jwt: {
    jwt_secret: process.env.JWT_SECRET,
    jwt_expires_in: process.env.JWT_EXPIRES_IN,
    jwt_refresh_secret: process.env.JWT_REFRESH_SECRET,
    jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
  },
  mail_config: {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASSWORD,
  },
  google_oauth: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: process.env.GOOGLE_REDIRECT_URI,
  },
  bcrypt_salt_round: 12,

  client: {
    url: process.env.CLIENT_URL,
  },
}
