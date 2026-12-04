const express = require('express')
const router = express.Router()
const contactLimiter = require('../middleware/rateLimiter')
const requireAdmin = require('../middleware/auth')
const {
  submitContact,
  getContacts,
  markAsRead,
  deleteContact,
} = require('../controllers/contact.controller')

router.post('/', contactLimiter, submitContact)
router.get('/', requireAdmin, getContacts)
router.put('/:id/read', requireAdmin, markAsRead)
router.delete('/:id', requireAdmin, deleteContact)

module.exports = router
