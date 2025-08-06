import { JwtPayload, Secret } from 'jsonwebtoken';
export declare const JwtHelpers: {
    generateJwtToken: (payload: string | Buffer | object, secret: Secret, expiresTime: string) => string;
    verifyToken: (token: string, secret: Secret) => JwtPayload;
};
//# sourceMappingURL=jwt-helpers.d.ts.map