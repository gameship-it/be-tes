import { Request, Response } from 'express';
export declare const AuthController: {
    signUpController: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    loginController: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    refreshTokenController: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    logoutController: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    googleAuthController: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=auth.controller.d.ts.map