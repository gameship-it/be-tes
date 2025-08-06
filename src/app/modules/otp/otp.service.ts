import { encrypt } from '@/utils/encrypt-decrypt'
import { OTP } from './otp.model'
import config from '@/config'
import { UserService } from '../user/user.service'
import { IOTPSchema } from './otp.interface'
import { generateNewOTPTemplate } from '@/helpers/generate-otp-template'
import { generateMailTransporter } from '@/helpers/generate-email-transporter'

/** * @summary Generate a random 6-digit OTP and encrypt it
 * @returns {Object} - Contains the plain OTP and its encrypted version
 */
const generateOTP = () => {
  const otp = Math.floor(1000 + Math.random() * 9000) // Generates a 4-digit OTP
  const encryptedOtp = encrypt(otp.toString())
  return {
    otp,
    encryptedOtp,
  }
}

/**
 * @summary Find OTP by property
 * @param {Record<string, unknown>} filter
 * @returns {Promise<Document>}
 */
const findOtp = async (filter: Record<string, unknown>) => {
  const otp = await OTP.findOne(filter).lean()
  return otp
}

/**
 * @summary Delete OTP by property
 * @param {Record<string, unknown>} filter
 */
const deleteOtp = async (filter: Record<string, unknown>) => {
  await OTP.deleteOne(filter)
}

/** * @summary Generate and send OTP to user's email
 * @param {string} email - User's email address
 * @returns {Promise<IOTPSchema | null>} - Returns the saved OTP document or null if sending fails  */
const sendEmailOtpService = async (
  email: string,
): Promise<IOTPSchema | null> => {
  const userExist = await UserService.getSingleUserService({ email })
  if (!userExist) {
    throw new Error('User not found')
  }

  const { _id } = userExist

  const { otp, encryptedOtp } = generateOTP()
  //mail options
  const mailOptions = {
    from: config.mail_config.user,
    to: email,
    subject: 'Verify your email',
    html: generateNewOTPTemplate(otp),
  }

  const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

  const newOtpVerification = new OTP({
    userId: _id,
    otp: encryptedOtp,
    createdAt: new Date(),
    expiresAt,
  })

  const transport = generateMailTransporter(
    config.mail_config.user as string,
    config.mail_config.password as string,
  )
  let savedOtp = null
  await transport.sendMail(mailOptions).then(async () => {
    savedOtp = await newOtpVerification.save()
  })

  return savedOtp
}

export const OtpService = {
  generateOTP,
  findOtp,
  deleteOtp,
  sendEmailOtpService,
}
