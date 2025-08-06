import { ObjectId } from 'mongoose';
import { USER_ROLE } from '../user/user.enum';
import { IUserSchema } from '../user/user.interface';
import { ILoginDto, IRefreshTokenResponse, IRegDto } from './auth.interface';
export declare const AuthService: {
    signUpService: (payload: IRegDto) => Promise<IUserSchema | null>;
    loginService: (payload: ILoginDto) => Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    googleAuthService: (payload: {
        code: string;
        role: USER_ROLE;
    }) => Promise<{
        otp: string | undefined;
        accessToken?: never;
        refreshToken?: never;
    } | {
        accessToken: string;
        refreshToken: string;
        otp?: never;
    }>;
    refreshTokenService: (token: string) => Promise<IRefreshTokenResponse | null>;
    logoutService: (id: ObjectId) => Promise<void>;
};
//# sourceMappingURL=auth.service.d.ts.map