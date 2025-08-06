import mongoose from 'mongoose'
import {
  IGenericErrorMessage,
  IGenericErrorResponse,
} from '@/interfaces/error.interface'

/** * Handles Mongoose ValidationError and returns a standardized error response.
 * @param {mongoose.Error.ValidationError} err - The Mongoose ValidationError object.
 * @returns An object containing the status code, message, and error messages.
 */
const handleValidationError = (
  err: mongoose.Error.ValidationError,
): IGenericErrorResponse => {
  const errors: IGenericErrorMessage[] = Object.values(err.errors).map(
    (el: mongoose.Error.ValidatorError | mongoose.Error.CastError) => {
      return {
        path: el?.path,
        message: el?.message,
      }
    },
  )

  const statusCode = 400

  return {
    statusCode,
    message: 'Validation error',
    errorMessages: errors,
  }
}

export default handleValidationError
