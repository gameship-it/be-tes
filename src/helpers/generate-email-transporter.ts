import nodemailer from 'nodemailer'

/**
 * @summary Mail transporter
 * @param {string} user
 * @param {string} pass
 * */
export const generateMailTransporter = (user: string, pass: string) =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  })
