import fs from 'fs'
import path from 'path'
import { ObjectId } from 'mongodb'

const dataDir = path.resolve('data')

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)

export const jsonDb = {
  collection(collectionName) {
    return new JsonCollection(collectionName)
  }
}

class JsonCollection {
  constructor(name) {
    this.filePath = path.join(dataDir, `${name}.json`)
  }

  async find(criteria = {}) {
    const entities = await this._read()
    const matches = entities.filter(entity => _matches(entity, criteria))
    return {
      skip(count) {
        matches.splice(0, count)
        return this
      },
      limit(count) {
        matches.splice(count)
        return this
      },
      toArray() {
        return Promise.resolve(matches)
      }
    }
  }

  async findOne(criteria = {}) {
    const entities = await this._read()
    return entities.find(entity => _matches(entity, criteria)) || null
  }

  async insertOne(entity) {
    const entities = await this._read()
    if (!entity._id) entity._id = new ObjectId()
    entities.push(entity)
    await this._write(entities)
    return { insertedId: entity._id }
  }

  async updateOne(criteria, update) {
    const entities = await this._read()
    const entity = entities.find(item => _matches(item, criteria))
    if (!entity) return { modifiedCount: 0 }

    if (update.$set) Object.assign(entity, update.$set)
    if (update.$push) {
      for (const [field, value] of Object.entries(update.$push)) {
        entity[field] ||= []
        entity[field].push(value)
      }
    }
    if (update.$pull) {
      for (const [field, value] of Object.entries(update.$pull)) {
        entity[field] = (entity[field] || []).filter(item =>
          !_matches(item, value)
        )
      }
    }

    await this._write(entities)
    return { modifiedCount: 1 }
  }

  async deleteOne(criteria) {
    const entities = await this._read()
    const idx = entities.findIndex(entity => _matches(entity, criteria))
    if (idx < 0) return { deletedCount: 0 }
    entities.splice(idx, 1)
    await this._write(entities)
    return { deletedCount: 1 }
  }

  async _read() {
    if (!fs.existsSync(this.filePath)) return []
    const json = fs.readFileSync(this.filePath, 'utf8')
    const entities = JSON.parse(json)
    return entities.map(entity => _deserialize(entity))
  }

  async _write(entities) {
    fs.writeFileSync(this.filePath, JSON.stringify(entities, null, 2))
  }
}

function _deserialize(entity) {
  if (entity._id && typeof entity._id === 'string') {
    entity._id = ObjectId.createFromHexString(entity._id)
  }
  return entity
}

function _matches(entity, criteria) {
  if (!criteria || Object.keys(criteria).length === 0) return true

  if (criteria.$or) {
    return criteria.$or.some(item => _matches(entity, item))
  }

  return Object.entries(criteria).every(([field, condition]) => {
    const value = field.split('.').reduce((obj, key) => obj?.[key], entity)
    if (condition && typeof condition === 'object' && '$regex' in condition) {
      const regex = new RegExp(condition.$regex, condition.$options || '')
      return regex.test(String(value))
    }
    if (condition && typeof condition === 'object' && '$gte' in condition) {
      return value >= condition.$gte
    }
    if (condition && typeof condition === 'object' && '$in' in condition) {
      return condition.$in.includes(value)
    }
    return value?.toString() === condition?.toString()
  })
}
