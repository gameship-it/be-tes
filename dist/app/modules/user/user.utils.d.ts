import { Secret } from 'jsonwebtoken';
export declare const findLastUserId: () => Promise<string | undefined>;
export declare const decodedUser: (token: string, secret: Secret) => import("jsonwebtoken").JwtPayload;
//# sourceMappingURL=user.utils.d.ts.map