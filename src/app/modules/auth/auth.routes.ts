import express, { Router } from 'express'
import { AuthController } from './auth.controller'
import { AuthValidation } from './auth.validation'
import validateRequest from '@/app/middlewares/validate-request'
import { checkAuth } from '@/app/middlewares/authentication'
import { OtpValidation } from '../otp/otp.validation'
import { OtpController } from '../otp/otp.controller'

const router: Router = express.Router()

router

  .post(
    '/register',
    validateRequest(AuthValidation.signupZodValidation),
    AuthController.signUpController,
  )
  .post(
    '/verify-email',
    validateRequest(OtpValidation.verifyOtpValidation),
    OtpController.verifyOtpController,
  )
  .post(
    '/login',
    validateRequest(AuthValidation.loginZodValidation),
    AuthController.loginController,
  )
  .post(
    '/google',
    validateRequest(AuthValidation.googleAuthZodValidation),
    AuthController.googleAuthController,
  )
  .post(
    '/refresh-token',
    validateRequest(AuthValidation.refreshTokenZodValidation),
    AuthController.refreshTokenController,
  )
  .get('/logout', checkAuth, AuthController.logoutController)

export const AuthRoutes = router
