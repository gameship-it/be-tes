/* eslint-disable @typescript-eslint/no-this-alias */
import config from '@/config'
import bcrypt from 'bcrypt'
import { model, ObjectId, Schema, Types } from 'mongoose'
import { USER_ROLE } from './user.enum'
import { IUserSchema, UserModel } from './user.interface'
import { findLastUserId } from './user.utils'

const UserSchema = new Schema<IUserSchema, UserModel>(
  {
    id: {
      type: String,
      //   required: true,
      unique: true,
      match: /^user#\d+$/,
      trim: true,
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    linkedinId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    firstName: {
      type: String,
      trim: true,
      required: true,
    },
    lastName: {
      type: String,
      trim: true,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      trim: true,
      required: true,
      //   minlength: 8,
    },
    role: {
      type: String,
      enum: USER_ROLE,
      required: true,
    },

    // Status fields
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: {
      type: Date,
    },

    employerId: {
      type: Types.ObjectId,
      ref: 'Employer',
    },
    candidateId: {
      type: Types.ObjectId,
      ref: 'Candidate',
    },
    // adminId: {
    // type: Types.ObjectId,
    // ref: 'Candidate',
    // },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
)

// Indexes for better query performance
UserSchema.index({ email: 1, role: 1 })
UserSchema.index({ role: 1, isBlocked: 1 })
UserSchema.index({ googleId: 1 }, { sparse: true })
UserSchema.index({ linkedinId: 1 }, { sparse: true })

// Hash password before saving
UserSchema.pre('save', async function (next) {
  const user = this

  if (!user.isModified('password'))
    // Only hash the password if it has been modified (or is new)
    return next()

  try {
    const lastUserId = await findLastUserId()

    if (lastUserId) {
      user.id =
        lastUserId.split('#')[0] +
        '#' +
        (parseInt(lastUserId.split('#')[1] as string) + 1)
    } else {
      user.id = 'user#1'
    }
    user.password = await bcrypt.hash(
      user.password,
      Number(config.bcrypt_salt_round),
    )
    next()
  } catch (error) {
    next(error as Error)
  }
})

// Update lastLoginAt when user logs in
UserSchema.methods.updateLastLogin = function () {
  this.lastLoginAt = new Date()
  return this.save()
}

// Check if user exists
UserSchema.static(
  'isUserExists',
  async function (obj: {
    _id?: ObjectId
    id?: string
    email?: string
    googleId?: string
    linkedinId?: string
  }): Promise<Pick<
    IUserSchema,
    | '_id'
    | 'id'
    | 'email'
    | 'password'
    | 'role'
    | 'isBlocked'
    | 'isEmailVerified'
  > | null> {
    return this.findOne(obj, {
      _id: 1,
      id: 1,
      password: 1,
      email: 1,
      role: 1,
      isBlocked: 1,
      isEmailVerified: 1,
    }).lean()
  },
)

// Check if password matches
UserSchema.static(
  'isPasswordMatch',
  async function (
    givenPassword: string,
    savedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(givenPassword, savedPassword)
  },
)

export const User = model<IUserSchema, UserModel>('User', UserSchema)
