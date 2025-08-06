// This file defines the ApiError class used for handling API errors in the application.
// It extends the built-in Error class and includes a statusCode property to indicate the HTTP status code of the error.
// The constructor allows for setting a custom message and stack trace, defaulting to the current stack trace if none is provided.
class ApiError extends Error {
  statusCode: number
  constructor(statusCode: number, message: string | undefined, stack = '') {
    super(message)
    this.statusCode = statusCode
    if (stack) {
      this.stack = stack
    } else {
      Error.captureStackTrace(this, this.constructor)
    }
  }
}

export default ApiError
