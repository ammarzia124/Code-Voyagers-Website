const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
require('dotenv').config()

const env = require('./src/config/env')
const corsOptions = require('./src/config/cors')
const connectDatabase = require('./src/config/db')
const errorHandler = require('./src/middleware/errorHandler')

const contactRoutes = require('./src/routes/contact.routes')
const newsletterRoutes = require('./src/routes/newsletter.routes')
const serviceRoutes = require('./src/routes/service.routes')

const app = express()

if (env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

app.use(helmet())
app.use(compression())
app.use(cors(corsOptions))
app.use(morgan('dev'))
app.use(express.json({ limit: '100kb' }))
app.use(express.urlencoded({ extended: true }))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.',
})
app.use('/api', limiter)

app.use('/api/contact', contactRoutes)
app.use('/api/newsletter', newsletterRoutes)
app.use('/api/services', serviceRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not found' })
})

app.use(errorHandler)

connectDatabase().then(() => {
  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`)
  })
})

module.exports = app
