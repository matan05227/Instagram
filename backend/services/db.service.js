import { MongoClient } from 'mongodb'

import { config } from '../config/index.js'
import { logger } from './logger.service.js'
import { jsonDb } from './json-db.service.js'

export const dbService = { getCollection }

let dbConn = null

async function getCollection(collectionName) {
  try {
    const db = await _connect()
    return db.collection(collectionName)
  } catch (err) {
    logger.error('Failed to get Mongo collection', err)
    throw err
  }
}

async function _connect() {
  if (dbConn) return dbConn

  if (config.useJsonDb) {
    dbConn = jsonDb
    return dbConn
  }

  try {
    const client = await MongoClient.connect(config.dbURL, {
      serverSelectionTimeoutMS: 1000
    })
    dbConn = client.db(config.dbName)
    return dbConn
  } catch (err) {
    logger.warn('MongoDB unavailable, using local JSON storage', err)
    dbConn = jsonDb
    return dbConn
  }
}

