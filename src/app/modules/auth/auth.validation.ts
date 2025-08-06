import { z } from 'zod'
import { USER_ROLE } from '../user/user.enum'

/*
Schema validation -> register
*/
const signupZodValidation = z.object({
  body: z
    .object({
      firstName: z
        .string({
          error: issue =>
            issue.input === undefined
              ? 'Firstname is required'
              : 'Please enter a valid name',
        })
        .min(3, {
          message: 'Firstname must be at least 3 characters long',
        })
        .max(20, {
          message: 'Firstname must not exceed 20 characters',
        }),
      lastName: z
        .string({
          error: issue =>
            issue.input === undefined
              ? 'Lastname is required'
              : 'Please enter a valid name',
        })
        .min(3, {
          message: 'Lastname must be at least 3 characters long',
        })
        .max(20, {
          message: 'Lastname must not exceed 20 characters',
        }),

      email: z.email({
        error: issue =>
          issue.input === undefined
            ? 'Email is required'
            : 'Please enter a valid email address',
      }),
      password: z.string({
        error: issue =>
          issue.input === undefined
            ? 'Password is required'
            : 'Please enter a valid password',
      }),
      confirmPassword: z
        .string({
          error: issue =>
            issue.input === undefined
              ? 'Confirm Password is required'
              : 'Please enter a valid password',
        })
        .optional(),
      role: z.enum([USER_ROLE.CANDIDATE, USER_ROLE.EMPLOYER]),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: "Password doesn't match",
      path: ['confirmPassword'],
    }),
})

/*
Schema validation -> login
*/
const loginZodValidation = z.object({
  body: z.object({
    email: z.email({
      error: issue =>
        issue.input === undefined
          ? 'Email is required'
          : 'Please enter a valid email address',
    }),
    password: z.string({
      error: issue =>
        issue.input === undefined
          ? 'Password is required'
          : 'Please enter a valid password',
    }),
  }),
})

/*
Schema validation -> login
*/
const refreshTokenZodValidation = z.object({
  cookies: z.object({
    refresh_token: z.string({
      error: issue =>
        issue.input === undefined
          ? 'Refresh token is required'
          : 'Please enter a valid token',
    }),
  }),
})

/*
Schema validation -> google auth
*/
const googleAuthZodValidation = z.object({
  body: z.object({
    code: z.string({
      error: issue =>
        issue.input === undefined
          ? 'Code is required'
          : 'Please enter a valid code',
    }),
    role: z.enum([USER_ROLE.CANDIDATE, USER_ROLE.EMPLOYER]),
  }),
})

/*
Schema validation -> change password
 */
const forgetPasswordValidation = z.object({
  body: z.object({
    newPassword: z.string({
      error: issue =>
        issue.input === undefined
          ? 'New password is required'
          : 'Please enter a valid password',
    }),
  }),
})

/*
Schema validation -> change password
 */
const changePasswordValidation = z.object({
  body: z.object({
    oldPassword: z.string({
      error: issue =>
        issue.input === undefined
          ? 'Old password is required'
          : 'Please enter a valid password',
    }),
    newPassword: z.string({
      error: issue =>
        issue.input === undefined
          ? 'New password is required'
          : 'Please enter a valid password',
    }),
  }),
})

export const AuthValidation = {
  loginZodValidation,
  refreshTokenZodValidation,
  changePasswordValidation,
  signupZodValidation,
  forgetPasswordValidation,
  googleAuthZodValidation,
}
