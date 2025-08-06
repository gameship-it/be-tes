import { z } from 'zod'

const verifyOtpValidation = z.object({
  body: z.object({
    otp: z
      .string()
      .trim()
      .length(4, 'Must be a 4 digit OTP')
      .regex(/^[0-9]{4}$/, 'Must be a 4 digit OTP with numbers only'),
  }),
})

export const OtpValidation = {
  verifyOtpValidation,
}
