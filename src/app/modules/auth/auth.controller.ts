import { Request, Response } from 'express'
import httpStatus from 'http-status'
import { JwtPayload } from 'jsonwebtoken'
import {
  ILoginResponse,
  IRefreshTokenResponse,
  IRegDto,
} from './auth.interface'
import { AuthService } from './auth.service'
import catchAsync from '@/shared/catch-async'
import ApiError from '@/errors/api-error'
import sendResponse from '@/shared/send-response'
import { ResponseStatus } from '@/enums'
import config from '@/config'
import { OtpService } from '../otp/otp.service'
import { decrypt } from '@/utils/encrypt-decrypt'

/*
 * Controller
 */

/*
======================
- POST 
- /auth/signup
======================
*/
const signUpController = catchAsync(async (req: Request, res: Response) => {
  const { ...payload } = req.body as IRegDto

  const signUpResponse = await AuthService.signUpService(payload)
  if (!signUpResponse) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to sign up!')
  }

  const otpResponse = await OtpService.sendEmailOtpService(signUpResponse.email)
  if (!otpResponse) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to send otp!')
  }

  sendResponse<object>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    status: ResponseStatus.SUCCESS,
    message: 'Account created successfully',
    data: {
      otp: decrypt(otpResponse.otp),
    },
  })
})

/*
================
- POST 
- /auth/login
================
*/
const loginController = catchAsync(async (req: Request, res: Response) => {
  const { ...loginData } = req.body

  const result = await AuthService.loginService(loginData)

  const { refreshToken, accessToken } = result

  const cookieOptions = {
    httpOnly: true,
    secure: config.env === 'production',
    maxAge:
      1000 *
      60 *
      60 *
      24 *
      parseInt(config.jwt.jwt_refresh_expires_in as string),
  }

  //set refresh token into cookie
  res.cookie('refresh_token', refreshToken, cookieOptions)

  if (!result) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to login!')
  }

  sendResponse<ILoginResponse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    status: ResponseStatus.SUCCESS,
    message: 'Login successful',
    data: {
      accessToken,
      refreshToken,
    },
  })
})

/*
================
- POST 
- /auth/google
================
*/
const googleAuthController = catchAsync(async (req: Request, res: Response) => {
  const { ...payload } = req.body

  const result = await AuthService.googleAuthService(payload)

  if (!result) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to login!')
  }

  const cookieOptions = {
    httpOnly: true,
    secure: config.env === 'production',
  }

  //set refresh token into cookie
  res.cookie('refresh_token', result.refreshToken, cookieOptions)

  sendResponse<Record<string, unknown>>(res, {
    statusCode: httpStatus.OK,
    success: true,
    status: ResponseStatus.SUCCESS,
    message: result.accessToken
      ? 'Login successful'
      : 'User created successfully',
    data: result,
  })
})

/*
========================
- POST 
- /auth/refresh-token
========================
*/
const refreshTokenController = catchAsync(
  async (req: Request, res: Response) => {
    const { refresh_token } = req.cookies

    const result = await AuthService.refreshTokenService(refresh_token)

    const cookieOptions = {
      httpOnly: true,
      secure: config.env === 'production',
    }

    //set refresh token into cookie
    res.cookie('refresh_token', refresh_token, cookieOptions)

    if (!result) {
      throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to login!')
    }

    sendResponse<IRefreshTokenResponse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Login successful',
      status: ResponseStatus.SUCCESS,
      data: result,
      links: {
        home: `/`,
      },
    })
  },
)

/*
=============================
- GET 
- /auth/logout
=============================
*/
const logoutController = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload
  if (!user) throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid request')
  else {
    let accessToken = req.headers.authorization?.split(' ')[1]
    const refreshToken = req.cookies.refresh_token

    if (accessToken && req.headers.authorization) {
      accessToken = ''
      res.setHeader('authorization', `Bearer ${accessToken}`)
    }
    if (refreshToken) {
      res.clearCookie('refresh_token')
    }
    req.user = null

    await AuthService.logoutService(user.userId)

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      status: ResponseStatus.SUCCESS,
      message: 'Logout successfully',
      data: {
        accessToken,
        refreshToken: req.cookies.refresh_token,
        user: req.user,
      },
    })
  }
})

export const AuthController = {
  signUpController,
  loginController,
  refreshTokenController,
  logoutController,
  googleAuthController,
}
