import { connection } from '@/db/connection'
import { config } from 'dotenv'
import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'

// Load test environment variables
config({ path: '.env.test' })

// Global test setup
describe('Database Connection', () => {
  let mongoServer: MongoMemoryServer | undefined

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create()
    process.env.DB_URI = mongoServer.getUri()
  })

  afterAll(async () => {
    await mongoose.disconnect()
    if (mongoServer) {
      await mongoServer.stop()
    }
  })

  it('should connect to the database successfully', async () => {
    const consoleLogSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    await connection(process.env.DB_URI as string)

    expect(consoleLogSpy).toHaveBeenCalledWith('DATABASE CONNECTION SUCCESSFUL')
    consoleLogSpy.mockRestore()
  })

  it('should handle connection error gracefully', async () => {
    const invalidUri = 'mongodb://invalid-uri'
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {})

    await connection(invalidUri)

    expect(consoleErrorSpy).toHaveBeenCalled()
    consoleErrorSpy.mockRestore()
  })
})

// Increase timeout for integration tests
jest.setTimeout(30000)

// Mock console methods in tests to reduce noise
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
}
