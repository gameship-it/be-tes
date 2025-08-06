import catchAsync from '@/shared/catch-async'
import { decrypt, encrypt } from '@/utils/encrypt-decrypt'
import { Request, Response } from 'express'
import ApiError from '@/errors/api-error'
import httpStatus from 'http-status'
import { UserService } from '../user/user.service'
import sendResponse from '@/shared/send-response'
import { ResponseStatus } from '@/enums'
import { ObjectId } from 'mongoose'
import { OtpService } from './otp.service'
import { RequestHandler } from 'express-serve-static-core'

/*OTP Controller*/

/**
 * Get OTP Controller
 * @method POST
 * @path /verify-otp
 * @body {otp: string} - Request Body
 */
const verifyOtpController: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const { otp } = req.body

    const isOtpExist = await OtpService.findOtp({ otp: encrypt(otp) })

    if (!isOtpExist)
      throw new ApiError(httpStatus.NOT_FOUND, "OTP doesn't exist")

    const isExistUser = await UserService.getSingleUserService({
      _id: isOtpExist.userId,
    })
    if (!isExistUser) throw new ApiError(httpStatus.NOT_FOUND, 'User not found')

    if (new Date(Date.now()) > isOtpExist.expiresAt)
      throw new ApiError(httpStatus.EXPECTATION_FAILED, 'OTP is expired')

    const isMatchedOtp = otp === decrypt(isOtpExist.otp)
    if (!isMatchedOtp) throw new ApiError(httpStatus.CONFLICT, 'Invalid OTP')

    const updatedUser = await UserService.userUpdateService(
      isExistUser._id as ObjectId,
      {
        isEmailVerified: true,
      },
    )

    if (!updatedUser)
      throw new ApiError(httpStatus.BAD_REQUEST, 'Failed to update user!')

    await OtpService.deleteOtp({ _id: isOtpExist._id })

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      status: ResponseStatus.SUCCESS,
      message: 'Email verification successful',
    })
  },
)

export const OtpController = {
  verifyOtpController,
}
