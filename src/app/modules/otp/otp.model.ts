import { Schema, model, ObjectId } from 'mongoose'
import { IOTPModel, IOTPSchema } from './otp.interface'

// OTP Schema
const otpSchema = new Schema<IOTPSchema, IOTPModel>(
  {
    otp: {
      type: String,
      required: true,
      trim: true,
      length: 4,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expireAfterSeconds: 0 },
    },
  },
  {
    timestamps: false,
    toJSON: {
      virtuals: true,
      getters: true,
    },
  },
)

// Indexes for better performance
otpSchema.index({ userId: 1, expiresAt: 1 })
otpSchema.index({ otp: 1, userId: 1 })

// Static method to check if OTP exists
otpSchema.static(
  'isOtpExist',
  async function (
    key: string,
    value: string | ObjectId,
  ): Promise<IOTPSchema | null> {
    return this.findOne({ [key]: value }).lean()
  },
)

// Static method to delete expired OTPs
otpSchema.static('deleteExpiredOtps', async function (): Promise<number> {
  const result = await this.deleteMany({
    expiresAt: { $lt: new Date() },
  })
  return result.deletedCount || 0
})

// Pre-save middleware to clean up expired OTPs for the same user
otpSchema.pre('save', async function (next) {
  try {
    // Find and delete expired OTPs for the same user
    const expiredOtps = await OTP.find({
      userId: this.userId,
      expiresAt: { $lt: new Date() },
    })

    if (expiredOtps.length > 0) {
      await OTP.deleteMany({
        userId: this.userId,
        expiresAt: { $lt: new Date() },
      })
    }

    // Also delete any existing valid OTPs for the same user (ensure only one OTP per user)
    await OTP.deleteMany({
      userId: this.userId,
      _id: { $ne: this._id },
    })

    next()
  } catch (error) {
    next(error as Error)
  }
})

// Instance method to check if OTP is expired
otpSchema.methods.isExpired = function (): boolean {
  return new Date() > this.expiresAt
}

// Instance method to check if OTP is valid
otpSchema.methods.isValid = function (inputOtp: string): boolean {
  return this.otp === inputOtp && !this.isExpired()
}

// Virtual to get remaining time in minutes
otpSchema.virtual('remainingMinutes').get(function () {
  const now = new Date()
  const diffMs = this.expiresAt.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diffMs / (1000 * 60)))
})

// Create and export the model
export const OTP = model<IOTPSchema, IOTPModel>('OTP', otpSchema)
