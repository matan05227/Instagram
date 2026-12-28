import express from 'express'

import { requireAuth } from '../../middlewares/requireAuth.middleware.js'
import {
  getStories,
  getStoryById,
  addStory,
  updateStory,
  removeStory,
  addStoryMsg
} from './story.controller.js'

const router = express.Router()

router.get('/', getStories)
router.get('/:id', getStoryById)
router.post('/', requireAuth, addStory)
router.put('/:id', requireAuth, updateStory)
router.delete('/:id', requireAuth, removeStory)
router.post('/:id/msg', requireAuth, addStoryMsg)

export const storyRoutes = router

