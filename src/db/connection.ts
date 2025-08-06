// import { logger } from '@/shared/logger'
import mongoose from 'mongoose'

/**
 * @summary Set up the MongoDB connection
 * @param {string} uri
 * */
export async function connection(uri: string) {
  try {
    await mongoose.connect(uri)
    console.log(`DATABASE CONNECTION SUCCESSFUL`)
  } catch (e) {
    // logger.error(JSON.stringify(e))
    console.error(
      'Failed to connect to DB:',
      e instanceof Error ? e.message : e,
    )
  }
}
