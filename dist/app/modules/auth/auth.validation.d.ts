import { z } from 'zod';
import { USER_ROLE } from '../user/user.enum';
export declare const AuthValidation: {
    loginZodValidation: z.ZodObject<{
        body: z.ZodObject<{
            email: z.ZodEmail;
            password: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    refreshTokenZodValidation: z.ZodObject<{
        cookies: z.ZodObject<{
            refresh_token: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    changePasswordValidation: z.ZodObject<{
        body: z.ZodObject<{
            oldPassword: z.ZodString;
            newPassword: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    signupZodValidation: z.ZodObject<{
        body: z.ZodObject<{
            firstName: z.ZodString;
            lastName: z.ZodString;
            email: z.ZodEmail;
            password: z.ZodString;
            confirmPassword: z.ZodOptional<z.ZodString>;
            role: z.ZodEnum<{
                employer: USER_ROLE.EMPLOYER;
                candidate: USER_ROLE.CANDIDATE;
            }>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    forgetPasswordValidation: z.ZodObject<{
        body: z.ZodObject<{
            newPassword: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
    googleAuthZodValidation: z.ZodObject<{
        body: z.ZodObject<{
            code: z.ZodString;
            role: z.ZodEnum<{
                employer: USER_ROLE.EMPLOYER;
                candidate: USER_ROLE.CANDIDATE;
            }>;
        }, z.core.$strip>;
    }, z.core.$strip>;
};
//# sourceMappingURL=auth.validation.d.ts.map