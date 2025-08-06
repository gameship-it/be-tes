import {} from 'winston-daily-rotate-file'
import { createLogger } from 'winston'
import {
  consoleTransport,
  errorFileTransport,
  infoFileTransport,
} from './logger-transports'

// This logger is used throughout the application for logging errors, info, and debug messages.
// It uses different transports for console and file logging, with daily rotation for file logs.
// The logger is configured to log messages in a specific format that includes the timestamp, log level, and message.
export const logger = createLogger({
  transports: [consoleTransport, errorFileTransport, infoFileTransport],
})
