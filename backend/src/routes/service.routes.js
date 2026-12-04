const express = require('express')
const router = express.Router()
const requireAdmin = require('../middleware/auth')
const { getServiceRequests, createServiceRequest, updateServiceRequest } = require('../controllers/service.controller')

router.get('/', requireAdmin, getServiceRequests)
router.post('/', requireAdmin, createServiceRequest)
router.put('/:id', requireAdmin, updateServiceRequest)

module.exports = router