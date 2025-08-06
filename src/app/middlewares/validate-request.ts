import { NextFunction, Request, Response } from 'express'
import { ZodObject, ZodType } from 'zod'

const validateRequest =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (zodSchema: ZodObject<any> | ZodType<ZodObject<any>>) =>
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
      try {
        await zodSchema.parseAsync({
          body: req.body,
          query: req.query,
          params: req.params,
          cookies: req.cookies,
          file: req.file,
          files: req.files,
        })
        return next()
      } catch (error) {
        next(error)
      }
    }

export default validateRequest
