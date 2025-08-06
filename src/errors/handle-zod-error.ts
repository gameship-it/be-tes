import {
  IGenericErrorMessage,
  IGenericErrorResponse,
} from '@/interfaces/error.interface'
import { ZodError } from 'zod'

/**
 * Handles Zod validation errors and returns a standardized error response.
 * @param {ZodError} error - The ZodError object containing validation issues.
 * @returns An object containing the status code, message, and error messages.
 */
const handleZodError = (error: ZodError): IGenericErrorResponse => {
  const errors: IGenericErrorMessage[] = error.issues.map(issue => {
    // Handle nested paths better
    const path = issue.path.length > 0 ? issue.path.join('.') : 'root'

    return {
      path: path as string,
      message: issue.message,
    }
  })

  const statusCode = 400

  return {
    statusCode,
    message: 'Validation Error',
    errorMessages: errors,
  }
}

export default handleZodError
