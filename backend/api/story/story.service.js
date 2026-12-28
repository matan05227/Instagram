import { ObjectId } from 'mongodb'

import { logger } from '../../services/logger.service.js'
import { makeId } from '../../services/util.service.js'
import { dbService } from '../../services/db.service.js'
import { asyncLocalStorage } from '../../services/als.service.js'

export const storyService = {
  remove,
  query,
  getById,
  add,
  update,
  addStoryMsg
}

async function query(filterBy = {}) {
  try {
    const criteria = {}
    if (filterBy.txt) {
      criteria.txt = { $regex: filterBy.txt, $options: 'i' }
    }
    const collection = await dbService.getCollection('story')
    return collection.find(criteria).toArray()
  } catch (err) {
    logger.error('Cannot find stories', err)
    throw err
  }
}

async function getById(storyId) {
  try {
    const collection = await dbService.getCollection('story')
    const story = await collection.findOne({
      _id: ObjectId.createFromHexString(storyId)
    })
    if (!story) throw new Error('Story not found')
    return story
  } catch (err) {
    logger.error(`Cannot find story ${storyId}`, err)
    throw err
  }
}

async function remove(storyId) {
  const { loggedinUser } = asyncLocalStorage.getStore()
  try {
    const criteria = {
      _id: ObjectId.createFromHexString(storyId)
    }
    if (!loggedinUser.isAdmin) criteria['owner._id'] = loggedinUser._id

    const collection = await dbService.getCollection('story')
    const result = await collection.deleteOne(criteria)
    if (result.deletedCount === 0) throw new Error('Not your story')
    return storyId
  } catch (err) {
    logger.error(`Cannot remove story ${storyId}`, err)
    throw err
  }
}

async function add(story) {
  try {
    const collection = await dbService.getCollection('story')
    await collection.insertOne(story)
    return story
  } catch (err) {
    logger.error('Cannot insert story', err)
    throw err
  }
}

async function update(story) {
  try {
    const criteria = {
      _id: ObjectId.createFromHexString(story._id)
    }
    const storyToSave = {
      txt: story.txt,
      imgUrl: story.imgUrl
    }
    const collection = await dbService.getCollection('story')
    await collection.updateOne(criteria, { $set: storyToSave })
    return story
  } catch (err) {
    logger.error(`Cannot update story ${story._id}`, err)
    throw err
  }
}

async function addStoryMsg(storyId, msg) {
  try {
    msg.id = makeId()
    const collection = await dbService.getCollection('story')
    await collection.updateOne(
      { _id: ObjectId.createFromHexString(storyId) },
      { $push: { msgs: msg } }
    )
    return msg
  } catch (err) {
    logger.error(`Cannot add story message ${storyId}`, err)
    throw err
  }
}

