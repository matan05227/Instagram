import { ObjectId } from 'mongodb'

import { dbService } from '../../services/db.service.js'
import { logger } from '../../services/logger.service.js'

export const userService = {
  add,
  getById,
  update,
  remove,
  query,
  getByUsername
}

async function query(filterBy = {}) {
  const criteria = _buildCriteria(filterBy)
  try {
    const collection = await dbService.getCollection('user')
    const users = await collection.find(criteria).toArray()
    return users.map(user => {
      delete user.password
      return user
    })
  } catch (err) {
    logger.error('Cannot find users', err)
    throw err
  }
}

async function getById(userId) {
  try {
    const collection = await dbService.getCollection('user')
    const user = await collection.findOne({
      _id: ObjectId.createFromHexString(userId)
    })
    if (!user) throw new Error('User not found')
    delete user.password
    return user
  } catch (err) {
    logger.error(`Cannot find user ${userId}`, err)
    throw err
  }
}

async function getByUsername(username) {
  try {
    const collection = await dbService.getCollection('user')
    const escapedUsername = username
      .trim()
      .toLowerCase()
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return collection.findOne({
      username: { $regex: `^${escapedUsername}$`, $options: 'i' }
    })
  } catch (err) {
    logger.error(`Cannot find user ${username}`, err)
    throw err
  }
}

async function remove(userId) {
  try {
    const collection = await dbService.getCollection('user')
    await collection.deleteOne({
      _id: ObjectId.createFromHexString(userId)
    })
  } catch (err) {
    logger.error(`Cannot remove user ${userId}`, err)
    throw err
  }
}

async function update(user) {
  try {
    const _id = ObjectId.createFromHexString(user._id)
    const userToSave = {
      fullname: user.fullname,
      imgUrl: user.imgUrl,
      score: user.score
    }
    const collection = await dbService.getCollection('user')
    await collection.updateOne({ _id }, { $set: userToSave })
    return { ...userToSave, _id }
  } catch (err) {
    logger.error(`Cannot update user ${user._id}`, err)
    throw err
  }
}

async function add(user) {
  try {
    const userToAdd = {
      username: user.username,
      password: user.password,
      fullname: user.fullname,
      imgUrl: user.imgUrl || '/img/react.svg',
      isAdmin: Boolean(user.isAdmin),
      score: 10000
    }
    const collection = await dbService.getCollection('user')
    await collection.insertOne(userToAdd)
    return userToAdd
  } catch (err) {
    logger.error('Cannot add user', err)
    throw err
  }
}

function _buildCriteria(filterBy) {
  const criteria = {}
  if (filterBy.txt) {
    const txtCriteria = { $regex: filterBy.txt, $options: 'i' }
    criteria.$or = [
      { username: txtCriteria },
      { fullname: txtCriteria }
    ]
  }
  if (filterBy.minBalance) {
    criteria.score = { $gte: filterBy.minBalance }
  }
  return criteria
}

