import fs from 'fs'
import { asyncLocalStorage } from './als.service.js'

export const logger = {
  debug: (...args) => doLog('DEBUG', ...args),
  info: (...args) => doLog('INFO', ...args),
  warn: (...args) => doLog('WARN', ...args),
  error: (...args) => doLog('ERROR', ...args)
}

const logsDir = './logs'

if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir)

function doLog(level, ...args) {
  const store = asyncLocalStorage.getStore()
  const userId = store?.loggedinUser?._id
  const strs = args.map(arg =>
    typeof arg === 'string' || _isError(arg) ? arg : JSON.stringify(arg)
  )

  if (userId) strs.push(userId)

  const line = `${new Date().toLocaleString('he')} - ${level} - ${strs.join(' | ')}\n`
  console.log(line)

  fs.appendFile(`${logsDir}/backend.log`, line, err => {
    if (err) console.log('FATAL: cannot write to log file')
  })
}

function _isError(err) {
  return err && err.stack && err.message
}

