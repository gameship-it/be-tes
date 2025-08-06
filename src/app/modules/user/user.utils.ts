import { JwtHelpers } from '@/helpers/jwt-helpers'
import { Secret } from 'jsonwebtoken'
import { User } from './user.model'

// find last user id
export const findLastUserId = async (): Promise<string | undefined> => {
  const users = await User.find({})
    .sort({
      createdAt: -1,
    })
    .lean()

  return users[0]?.id
}

//decode suer
export const decodedUser = (token: string, secret: Secret) => {
  const decoded = JwtHelpers.verifyToken(token, secret)
  return decoded
}
