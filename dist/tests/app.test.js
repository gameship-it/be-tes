"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("../app"));
const supertest_1 = __importDefault(require("supertest"));
describe('App Integration Tests', () => {
    describe('GET /', () => {
        it('should redirect to health endpoint', async () => {
            const response = await (0, supertest_1.default)(app_1.default).get('/').expect(302);
            expect(response.headers.location).toBe('/api/v1/health');
        });
    });
    describe('GET /api/v1/health', () => {
        it('should return health status', async () => {
            const response = await (0, supertest_1.default)(app_1.default).get('/api/v1/health').expect(200);
            expect(response.body).toMatchObject({
                message: 'OK',
                uptime: expect.any(Number),
                timestamp: expect.any(Number),
            });
        });
    });
    describe('404 Handler', () => {
        it('should handle non-existent routes', async () => {
            const response = await (0, supertest_1.default)(app_1.default).get('/non-existent-route').expect(404);
            expect(response.body).toHaveProperty('message');
        });
    });
});
//# sourceMappingURL=app.test.js.map