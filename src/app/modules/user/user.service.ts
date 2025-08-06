import httpStatus from 'http-status'
import { User } from './user.model'
import ApiError from '@/errors/api-error'
import { IUserSchema } from './user.interface'
import { ObjectId } from 'mongoose'

/* get user by id */
const getSingleUserService = async (payload: Record<string, unknown>) => {
  const user = await User.isUserExists(payload)
  if (!user) throw new ApiError(httpStatus.NOT_FOUND, 'User not found')
  return user
}

// update user service
const userUpdateService = async (
  id: ObjectId,
  payload: Record<string, unknown>,
) => {
  const updatedUser = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean()
  return updatedUser
}

export const UserService: {
  getSingleUserService: (
    payload: Record<string, unknown>,
  ) => Promise<IUserSchema | null>
  userUpdateService: (
    id: ObjectId,
    payload: Record<string, unknown>,
  ) => Promise<unknown>
} = {
  getSingleUserService,
  userUpdateService,
}
