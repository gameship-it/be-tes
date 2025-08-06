import { USER_ROLE } from '../user/user.enum';
export type ILoginDto = {
    email: string;
    password: string;
};
export type IRegDto = ILoginDto & {
    firstName: string;
    lastName: string;
    confirmPassword?: string;
    role: USER_ROLE;
};
export type ILoginResponse = {
    accessToken: string;
    refreshToken?: string;
};
export type IRefreshTokenResponse = {
    accessToken: string;
};
export type IPasswordData = {
    oldPassword: string;
    newPassword: string;
};
//# sourceMappingURL=auth.interface.d.ts.map