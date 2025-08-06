import globalErrorHandler from '@/app/middlewares/global-error-handler'
import notFoundHandler from '@/app/middlewares/not-found-handler'
import { RootRoutes } from '@/app/routes/index'
import express, { Application, Request, Response } from 'express'
import applyMiddlewares from './middleware'

const app: Application = express()
applyMiddlewares(app)

app.get('/', (_req: Request, res: Response) => {
  res.redirect('/api/v1/health')
})
//health
app.get('/api/v1/health', (_req: Request, res: Response) => {
  const healthcheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now(),
  }
  try {
    res.send(healthcheck)
  } catch (error: unknown) {
    healthcheck.message = (error as Error).message
    res.status(503).send()
  }
})

app.use('/api/v1', RootRoutes)

//global error handler
app.use(globalErrorHandler)

//not found handler
app.use(notFoundHandler)

export default app
