import config from '@/config'
import ApiError from '@/errors/api-error'
import { JwtHelpers } from '@/helpers/jwt-helpers'
import { decrypt } from '@/utils/encrypt-decrypt'
import axios from 'axios'
import httpStatus from 'http-status'
import { JwtPayload, Secret } from 'jsonwebtoken'
import { ObjectId } from 'mongoose'
import qs from 'qs'
import { OtpService } from '../otp/otp.service'
import { USER_ROLE } from '../user/user.enum'
import { IUserSchema } from '../user/user.interface'
import { User } from '../user/user.model'
import { decodedUser } from '../user/user.utils'
import { ILoginDto, IRefreshTokenResponse, IRegDto } from './auth.interface'

/*
 * Service
 */

/*
================
- POST 
- /auth/signup
================
*/
const signUpService = async (payload: IRegDto): Promise<IUserSchema | null> => {
  //check if user exists or not
  const isExist = await User.isUserExists({ email: payload.email })

  if (isExist) {
    throw new ApiError(httpStatus.CONFLICT, 'User already exists, please login')
  }

  const newUser = new User({
    ...payload,
  })

  return await newUser.save()
}

/*
================
- POST 
- /auth/login
================
*/
const loginService = async (
  payload: ILoginDto,
): Promise<{
  accessToken: string
  refreshToken: string
}> => {
  const { email, password } = payload

  //check if user exists or not
  const isExist = await User.isUserExists({ email: email })

  if (!isExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist')
  }

  //compare password with saved password using bcrypt
  const isMatched = await User.isPasswordMatch(password, isExist?.password)

  if (!isMatched) {
    throw new ApiError(httpStatus.CONFLICT, "Password doesn't match'")
  }

  //create accessToken & refreshToken
  const { _id: id } = isExist

  const accessToken = JwtHelpers.generateJwtToken(
    {
      email: isExist.email,
      role: isExist.role,
    },
    config.jwt.jwt_secret as Secret,
    config.jwt.jwt_expires_in as string,
  )
  const refreshToken = JwtHelpers.generateJwtToken(
    {
      email: isExist.email,
      role: isExist.role,
    },
    config.jwt.jwt_refresh_secret as Secret,
    config.jwt.jwt_refresh_expires_in as string,
  )

  //update refreshToken in db
  await User.findByIdAndUpdate({ _id: id }, { refreshToken })

  return {
    accessToken,
    refreshToken,
  }
}

/*
================
- POST
- /auth/google
================
*/
const googleAuthService = async (payload: {
  code: string
  role: USER_ROLE
}) => {
  const { code, role } = payload
  // Request for access token
  const response = await axios.post(
    'https://oauth2.googleapis.com/token',
    qs.stringify({
      code,
      client_id: config.google_oauth.clientId,
      client_secret: config.google_oauth.clientSecret,
      redirect_uri: config.google_oauth.redirectUri,
      grant_type: 'authorization_code',
    }),
  )
  const { access_token } = response.data
  // Get user info using the access token
  const userInfoResponse = await axios.get(
    'https://www.googleapis.com/oauth2/v3/userinfo',
    {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    },
  )

  const existUser = await User.isUserExists({
    email: userInfoResponse.data.email,
  })

  if (!existUser) {
    // If user does not exist, create a new user
    const newGoogleUser = new User({
      email: userInfoResponse.data.email,
      firstName: userInfoResponse.data.given_name,
      lastName: userInfoResponse.data.family_name,
      password: Math.random().toString(36).slice(-8), // Generate a random password
      role,
    })

    const savedUser = await newGoogleUser.save()
    if (!savedUser) {
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        'Failed to create user',
      )
    }

    // Send OTP to the user's email
    const otpResponse = await OtpService.sendEmailOtpService(savedUser.email)
    if (!otpResponse) {
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        'Failed to send otp!',
      )
    }

    return {
      otp: decrypt(otpResponse.otp),
    }
  }

  const tokenData = {
    id: existUser.id,
    firstName: existUser.firstName,
    lastName: existUser.lastName,
    email: existUser.email,
    role: existUser.role,
  }

  const token = JwtHelpers.generateJwtToken(
    tokenData,
    config.jwt.jwt_secret as Secret,
    config.jwt.jwt_expires_in as string,
  )
  const refreshToken = JwtHelpers.generateJwtToken(
    tokenData,
    config.jwt.jwt_refresh_secret as Secret,
    config.jwt.jwt_refresh_expires_in as string,
  )

  return {
    accessToken: token,
    refreshToken,
  }
}

/*
==========================
- POST 
- /auth/refresh-token
==========================
*/
const refreshTokenService = async (
  token: string,
): Promise<IRefreshTokenResponse | null> => {
  let verifiedToken: JwtPayload | null = null

  verifiedToken = decodedUser(token, config.jwt.jwt_refresh_secret as Secret)
  if (!verifiedToken) {
    throw new ApiError(httpStatus.FORBIDDEN, 'Invalid refresh token')
  }

  const { email } = verifiedToken

  const isUserExist = await User.isUserExists({ email })
  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist')
  }

  //generate new access token
  const newAccessToken = JwtHelpers.generateJwtToken(
    {
      email: isUserExist.email,
      role: isUserExist.role,
    },
    config.jwt.jwt_secret as Secret,
    config.jwt.jwt_expires_in as string,
  )

  return {
    accessToken: newAccessToken,
  }
}

/*
==========================
- GET 
- /auth/logout
==========================
*/
const logoutService = async (id: ObjectId): Promise<void> => {
  const isUserExist = await User.isUserExists({ _id: id })
  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist')
  }

  //remove refreshToken from db
  await User.findByIdAndUpdate({ _id: id }, { refreshToken: '' })
}

export const AuthService = {
  signUpService,
  loginService,
  googleAuthService,

  refreshTokenService,
  logoutService,
}
