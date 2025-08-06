import http from 'http'
import app from './app'
import config from './config'
import socket from './lib/socket'
import { logger } from './shared/logger'
import { connection } from './db/connection'
export const httpServer = http.createServer(app)

//handle Uncaught exceptions
process.on('uncaughtException', error => {
  logger.error(error)
  // console.error(error)
  process.exit(1)
})

// db connection
connection(config.db.uri as string)
  .then(() => {
    const PORT = config.port
    httpServer.listen(PORT, async () => {
      console.log('Server is listening to port: ', PORT)
    })
  })
  .then(() => socket(httpServer))
  .catch(e => logger.error(JSON.stringify(e)))

//handle Unhandledrejection: Gracefully off the server
process.on('unhandledRejection', error => {
  if (httpServer) {
    httpServer.close(() => {
      // logger.error(error)
      console.error(error)
      process.exit(1)
    })
  } else {
    process.exit(1)
  }
})
//SIGTERM detection
process.on('SIGTERM', () => {
  // logger.info('SIGTERM is received')
  console.log('SIGTERM is received')
  if (httpServer) {
    httpServer.close()
  }
})
