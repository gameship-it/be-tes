import app from '@/app'
import request from 'supertest'

// Jest test suite for the Express app
describe('App Integration Tests', () => {
  describe('GET /', () => {
    it('should redirect to health endpoint', async () => {
      const response = await request(app).get('/').expect(302)

      expect(response.headers.location).toBe('/api/v1/health')
    })
  })

  describe('GET /api/v1/health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/api/v1/health').expect(200)

      expect(response.body).toMatchObject({
        message: 'OK',
        uptime: expect.any(Number),
        timestamp: expect.any(Number),
      })
    })
  })

  describe('404 Handler', () => {
    it('should handle non-existent routes', async () => {
      const response = await request(app).get('/non-existent-route').expect(404)

      expect(response.body).toHaveProperty('message')
    })
  })
})
