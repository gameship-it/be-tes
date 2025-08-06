"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connection = connection;
const mongoose_1 = __importDefault(require("mongoose"));
async function connection(uri) {
    try {
        await mongoose_1.default.connect(uri);
        console.log(`DATABASE CONNECTION SUCCESSFUL`);
    }
    catch (e) {
        console.error('Failed to connect to DB:', e instanceof Error ? e.message : e);
    }
}
//# sourceMappingURL=connection.js.map