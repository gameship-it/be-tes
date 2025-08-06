import { NextFunction, Request, RequestHandler, Response } from 'express'

/** * A utility function to catch asynchronous errors in Express route handlers.
 * It wraps the provided function and catches any errors, passing them to the next middleware.
 * @param fn - The asynchronous function to be wrapped.
 * @returns A new function that handles the request, response, and next parameters.
 */
const catchAsync = (fn: RequestHandler) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      await fn(req, res, next)
    } catch (error) {
      next(error)
    }
  }
}

export default catchAsync
