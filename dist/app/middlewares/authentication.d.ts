import { NextFunction, Request, Response } from 'express';
export declare const checkAuth: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
export declare const authenticateRoles: (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=authentication.d.ts.map