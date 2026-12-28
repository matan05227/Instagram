import { storyService } from './story.service.js'
import { logger } from '../../services/logger.service.js'

export async function getStories(req, res) {
  try {
    const stories = await storyService.query({
      txt: req.query.txt || ''
    })
    res.json(stories)
  } catch (err) {
    logger.error('Failed to get stories', err)
    res.status(400).send({ err: 'Failed to get stories' })
  }
}

export async function getStoryById(req, res) {
  try {
    const story = await storyService.getById(req.params.id)
    res.json(story)
  } catch (err) {
    logger.error('Failed to get story', err)
    res.status(400).send({ err: 'Failed to get story' })
  }
}

export async function addStory(req, res) {
  try {
    const story = {
      txt: req.body.txt,
      imgUrl: req.body.imgUrl,
      owner: req.loggedinUser,
      msgs: []
    }
    const addedStory = await storyService.add(story)
    res.json(addedStory)
  } catch (err) {
    logger.error('Failed to add story', err)
    res.status(400).send({ err: 'Failed to add story' })
  }
}

export async function updateStory(req, res) {
  const story = req.body
  const { _id: userId, isAdmin } = req.loggedinUser

  if (!isAdmin && story.owner?._id !== userId) {
    return res.status(403).send('Not your story')
  }

  try {
    const updatedStory = await storyService.update(story)
    res.json(updatedStory)
  } catch (err) {
    logger.error('Failed to update story', err)
    res.status(400).send({ err: 'Failed to update story' })
  }
}

export async function removeStory(req, res) {
  try {
    const storyId = await storyService.remove(req.params.id)
    res.send(storyId)
  } catch (err) {
    logger.error('Failed to remove story', err)
    res.status(400).send({ err: 'Failed to remove story' })
  }
}

export async function addStoryMsg(req, res) {
  try {
    const msg = {
      txt: req.body.txt,
      by: req.loggedinUser
    }
    const savedMsg = await storyService.addStoryMsg(req.params.id, msg)
    res.json(savedMsg)
  } catch (err) {
    logger.error('Failed to add story message', err)
    res.status(400).send({ err: 'Failed to add story message' })
  }
}

