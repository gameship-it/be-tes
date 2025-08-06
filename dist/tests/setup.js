"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const connection_1 = require("../db/connection");
const dotenv_1 = require("dotenv");
const mongodb_memory_server_1 = require("mongodb-memory-server");
const mongoose_1 = __importDefault(require("mongoose"));
(0, dotenv_1.config)({ path: '.env.test' });
describe('Database Connection', () => {
    let mongoServer;
    beforeAll(async () => {
        mongoServer = await mongodb_memory_server_1.MongoMemoryServer.create();
        process.env.DB_URI = mongoServer.getUri();
    });
    afterAll(async () => {
        await mongoose_1.default.disconnect();
        if (mongoServer) {
            await mongoServer.stop();
        }
    });
    it('should connect to the database successfully', async () => {
        const consoleLogSpy = jest
            .spyOn(console, 'log')
            .mockImplementation(() => { });
        await (0, connection_1.connection)(process.env.DB_URI);
        expect(consoleLogSpy).toHaveBeenCalledWith('DATABASE CONNECTION SUCCESSFUL');
        consoleLogSpy.mockRestore();
    });
    it('should handle connection error gracefully', async () => {
        const invalidUri = 'mongodb://invalid-uri';
        const consoleErrorSpy = jest
            .spyOn(console, 'error')
            .mockImplementation(() => { });
        await (0, connection_1.connection)(invalidUri);
        expect(consoleErrorSpy).toHaveBeenCalled();
        consoleErrorSpy.mockRestore();
    });
});
jest.setTimeout(30000);
global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};
//# sourceMappingURL=setup.js.map