import { authService } from './auth.service.js'
import { logger } from '../../services/logger.service.js'

export async function login(req, res) {
  const { username, password } = req.body
  try {
    const user = await authService.login(username, password)
    const loginToken = authService.getLoginToken(user)
    logger.info('User login:', user)
    res.cookie('loginToken', loginToken, _getCookieOptions())
    res.json(user)
  } catch (err) {
    logger.error('Failed to login', err)
    res.status(401).send({ err: 'Failed to login' })
  }
}

export async function signup(req, res) {
  try {
    const credentials = req.body
    await authService.signup(credentials)
    const user = await authService.login(credentials.username, credentials.password)
    const loginToken = authService.getLoginToken(user)
    logger.info('User signup:', user)
    res.cookie('loginToken', loginToken, _getCookieOptions())
    res.json(user)
  } catch (err) {
    logger.error('Failed to signup', err)
    res.status(400).send({ err: 'Failed to signup' })
  }
}

export async function logout(req, res) {
  res.clearCookie('loginToken')
  res.send({ msg: 'Logged out successfully' })
}

export function getSession(req, res) {
  const loggedinUser = authService.validateToken(req.cookies?.loginToken)
  res.json(loggedinUser || null)
}

function _getCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production'
  return {
    sameSite: isProduction ? 'None' : 'Lax',
    secure: isProduction,
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000
  }
}

