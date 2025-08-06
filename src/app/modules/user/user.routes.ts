import express from 'express'
import { checkAuth } from '../../middlewares/authentication'
import { UserController } from './user.controller'

const router = express.Router()

router.get('/:id', checkAuth, UserController.getSingleUserController)

export const UserRoutes = router
