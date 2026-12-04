const ServiceRequest = require('../../../database/models/ServiceRequest.model')

const REQUEST_STATUSES = ['new', 'contacted', 'in-progress', 'closed']
const UPDATABLE_FIELDS = ['name', 'email', 'phone', 'service', 'message', 'budget', 'timeline', 'status']

exports.getServiceRequests = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20))

    const query = {}
    if (REQUEST_STATUSES.includes(req.query.status)) {
      query.status = req.query.status
    }

    const requests = await ServiceRequest.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
    const total = await ServiceRequest.countDocuments(query)
    res.json({ success: true, data: requests, total, page, pages: Math.ceil(total / limit) })
  } catch (error) {
    next(error)
  }
}

exports.createServiceRequest = async (req, res, next) => {
  try {
    const { name, email, phone, service, message, budget, timeline } = req.body
    const request = await ServiceRequest.create({ name, email, phone, service, message, budget, timeline })
    res.status(201).json({ success: true, data: request, message: 'Service request submitted!' })
  } catch (error) {
    next(error)
  }
}

exports.updateServiceRequest = async (req, res, next) => {
  try {
    const updates = {}
    for (const field of UPDATABLE_FIELDS) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'No updatable fields provided.' })
    }

    const request = await ServiceRequest.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' })
    res.json({ success: true, data: request })
  } catch (error) {
    next(error)
  }
}