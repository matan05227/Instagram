import Cryptr from 'cryptr'
import bcrypt from 'bcrypt'

import { userService } from '../user/user.service.js'
import { logger } from '../../services/logger.service.js'

const cryptr = new Cryptr(process.env.SECRET || 'Instagram-Secret-1234')

export const authService = {
  signup,
  login,
  getLoginToken,
  validateToken
}

async function login(username, password) {
  username = _normalizeUsername(username)
  logger.debug(`auth.service - login with username: ${username}`)

  const user = await userService.getByUsername(username)
  if (!user) throw new Error('Invalid username or password')

  const match = await bcrypt.compare(password, user.password)
  if (!match) throw new Error('Invalid username or password')

  delete user.password
  user._id = user._id.toString()
  return user
}

async function signup({ username, password, fullname, imgUrl, isAdmin }) {
  username = _normalizeUsername(username)
  logger.debug(`auth.service - signup with username: ${username}`)
  if (!username || !password || !fullname) {
    throw new Error('Missing required signup information')
  }

  const userExist = await userService.getByUsername(username)
  if (userExist) throw new Error('Username already taken')

  const hash = await bcrypt.hash(password, 10)
  return userService.add({ username, password: hash, fullname, imgUrl, isAdmin })
}

function getLoginToken(user) {
  const userInfo = {
    _id: user._id,
    username: user.username,
    fullname: user.fullname,
    imgUrl: user.imgUrl,
    score: user.score,
    isAdmin: user.isAdmin
  }
  return cryptr.encrypt(JSON.stringify(userInfo))
}

function validateToken(loginToken) {
  try {
    return JSON.parse(cryptr.decrypt(loginToken))
  } catch {
    return null
  }
}

function _normalizeUsername(username) {
  return username?.trim().toLowerCase()
}

