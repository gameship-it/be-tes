import { NextFunction, Request, Response } from 'express';
import { ZodObject, ZodType } from 'zod';
declare const validateRequest: (zodSchema: ZodObject<any> | ZodType<ZodObject<any>>) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default validateRequest;
//# sourceMappingURL=validate-request.d.ts.map