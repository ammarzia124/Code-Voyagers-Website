const crypto = require('crypto')
const env = require('../config/env')

const extractKey = (req) => {
  const headerKey = req.get('x-api-key')
  if (typeof headerKey === 'string' && headerKey.trim().length > 0) {
    return headerKey.trim()
  }

  const authorization = req.get('authorization')
  if (typeof authorization === 'string') {
    const bearer = authorization.match(/^Bearer\s+(.+)$/i)
    if (bearer) return bearer[1].trim()
  }

  return null
}

const digest = (value) => crypto.createHash('sha256').update(value, 'utf8').digest()

const matches = (provided, expected) => crypto.timingSafeEqual(digest(provided), digest(expected))

const requireAdmin = (req, res, next) => {
  const expected = env.ADMIN_API_KEY

  if (!expected) {
    console.error('SECURITY: ADMIN_API_KEY is not set. Admin API is locked and will return 503.')
    return res.status(503).json({ success: false, message: 'Admin API is not configured' })
  }

  const provided = extractKey(req)

  if (!provided || !matches(provided, expected)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }

  next()
}

module.exports = requireAdmin