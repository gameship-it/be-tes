"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthValidation = void 0;
const zod_1 = require("zod");
const user_enum_1 = require("../user/user.enum");
const signupZodValidation = zod_1.z.object({
    body: zod_1.z
        .object({
        firstName: zod_1.z
            .string({
            error: issue => issue.input === undefined
                ? 'Firstname is required'
                : 'Please enter a valid name',
        })
            .min(3, {
            message: 'Firstname must be at least 3 characters long',
        })
            .max(20, {
            message: 'Firstname must not exceed 20 characters',
        }),
        lastName: zod_1.z
            .string({
            error: issue => issue.input === undefined
                ? 'Lastname is required'
                : 'Please enter a valid name',
        })
            .min(3, {
            message: 'Lastname must be at least 3 characters long',
        })
            .max(20, {
            message: 'Lastname must not exceed 20 characters',
        }),
        email: zod_1.z.email({
            error: issue => issue.input === undefined
                ? 'Email is required'
                : 'Please enter a valid email address',
        }),
        password: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'Password is required'
                : 'Please enter a valid password',
        }),
        confirmPassword: zod_1.z
            .string({
            error: issue => issue.input === undefined
                ? 'Confirm Password is required'
                : 'Please enter a valid password',
        })
            .optional(),
        role: zod_1.z.enum([user_enum_1.USER_ROLE.CANDIDATE, user_enum_1.USER_ROLE.EMPLOYER]),
    })
        .refine(data => data.password === data.confirmPassword, {
        message: "Password doesn't match",
        path: ['confirmPassword'],
    }),
});
const loginZodValidation = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.email({
            error: issue => issue.input === undefined
                ? 'Email is required'
                : 'Please enter a valid email address',
        }),
        password: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'Password is required'
                : 'Please enter a valid password',
        }),
    }),
});
const refreshTokenZodValidation = zod_1.z.object({
    cookies: zod_1.z.object({
        refresh_token: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'Refresh token is required'
                : 'Please enter a valid token',
        }),
    }),
});
const googleAuthZodValidation = zod_1.z.object({
    body: zod_1.z.object({
        code: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'Code is required'
                : 'Please enter a valid code',
        }),
        role: zod_1.z.enum([user_enum_1.USER_ROLE.CANDIDATE, user_enum_1.USER_ROLE.EMPLOYER]),
    }),
});
const forgetPasswordValidation = zod_1.z.object({
    body: zod_1.z.object({
        newPassword: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'New password is required'
                : 'Please enter a valid password',
        }),
    }),
});
const changePasswordValidation = zod_1.z.object({
    body: zod_1.z.object({
        oldPassword: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'Old password is required'
                : 'Please enter a valid password',
        }),
        newPassword: zod_1.z.string({
            error: issue => issue.input === undefined
                ? 'New password is required'
                : 'Please enter a valid password',
        }),
    }),
});
exports.AuthValidation = {
    loginZodValidation,
    refreshTokenZodValidation,
    changePasswordValidation,
    signupZodValidation,
    forgetPasswordValidation,
    googleAuthZodValidation,
};
//# sourceMappingURL=auth.validation.js.map