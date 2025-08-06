import compression from 'compression'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express, { Application } from 'express'
import helmet from 'helmet'

/**
 * bypass middlewares to app
 * @param app {Application}
 */
const applyMiddlewares = (app: Application) => {
  app.use(helmet())
  app.use(
    compression({
      // Optional: Configure compression options
      level: 6, // Compression level (0-9, where 9 is best compression)
      threshold: 1024, // Only compress responses larger than 1kb
      filter: (req, res) => {
        // Don't compress if the request includes a cache-control header with no-transform
        if (
          req.headers['cache-control'] &&
          req.headers['cache-control'].includes('no-transform')
        ) {
          return false
        }
        // Use compression filter function
        return compression.filter(req, res)
      },
    }),
  )
  app.use(cookieParser())
  app.use(
    cors({
      origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
      credentials: true,
    }),
  )
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))
  app.use(express.static('public'))
}

export default applyMiddlewares
