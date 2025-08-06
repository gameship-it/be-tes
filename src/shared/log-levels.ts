// This file defines the log levels used in the application.
// These levels are used to categorize log messages based on their severity.
// The levels are ordered from most severe (ERROR) to least severe (SILLY).
// This allows for filtering and managing logs effectively.
export enum LOG_LEVELS {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  HTTP = 'http',
  VERBOSE = 'verbose',
  DEBUG = 'debug',
  SILLY = 'silly',
}
