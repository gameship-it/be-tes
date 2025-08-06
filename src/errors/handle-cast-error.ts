import mongoose from 'mongoose'
import { IGenericErrorMessage } from '@/interfaces/error.interface'

/** * Handles Mongoose CastError and returns a standardized error response.
 * @param {mongoose.Error.CastError} err - The Mongoose CastError object.
 * @returns An object containing the status code, message, and error messages.
 */
const handleCastError = (err: mongoose.Error.CastError) => {
  const errors: IGenericErrorMessage[] = [
    {
      path: err.path,
      message: 'Invalid Id',
    },
  ]
  const statusCode = 400

  return {
    statusCode,
    message: 'Cast error',
    errorMessages: errors,
  }
}

export default handleCastError
