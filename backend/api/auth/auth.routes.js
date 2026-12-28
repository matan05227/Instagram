import express from 'express'

import { login, signup, logout, getSession } from './auth.controller.js'

const router = express.Router()

router.post('/login', login)
router.post('/signup', signup)
router.post('/logout', logout)
router.get('/me', getSession)

export const authRoutes = router

