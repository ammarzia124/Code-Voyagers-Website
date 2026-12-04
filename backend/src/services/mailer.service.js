const nodemailer = require('nodemailer')
const env = require('../config/env')

const transporter = nodemailer.createTransport({
  host: env.MAILER_HOST,
  port: env.MAILER_PORT,
  auth: {
    user: env.MAILER_USER,
    pass: env.MAILER_PASS,
  },
})

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const sendNewsletterWelcome = async (email) => {
  if (!env.MAILER_USER) return

  await transporter.sendMail({
    from: env.MAILER_USER,
    to: email,
    subject: 'Welcome to Code Voyagers Newsletter',
    html: `
      <h2>Welcome to Code Voyagers!</h2>
      <p>Thank you for subscribing to our newsletter. You will receive updates on our latest projects, insights, and industry trends.</p>
    `,
  })
}

const sendContactNotification = async (inquiry) => {
  if (!env.MAILER_USER) return

  await transporter.sendMail({
    from: env.MAILER_USER,
    to: env.MAILER_USER,
    replyTo: inquiry.email,
    subject: `New Contact: ${inquiry.name} — ${inquiry.serviceInterested}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
      ${inquiry.company ? `<p><strong>Company:</strong> ${escapeHtml(inquiry.company)}</p>` : ''}
      <p><strong>Service:</strong> ${escapeHtml(inquiry.serviceInterested)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(inquiry.message)}</p>
    `,
  })
}

module.exports = { sendContactNotification, sendNewsletterWelcome }