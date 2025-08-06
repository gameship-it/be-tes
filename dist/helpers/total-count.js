"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.totalCount = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const totalCount = async (collectionName, filter = {}) => {
    try {
        const db = mongoose_1.default.connection?.db;
        if (!db) {
            throw new Error('MongoDB connection not initialized or db not available.');
        }
        const collection = db.collection(collectionName);
        const count = await collection.countDocuments(filter);
        return count;
    }
    catch (error) {
        console.error(`Error in getCollectionCount:`, error);
        throw error;
    }
};
exports.totalCount = totalCount;
//# sourceMappingURL=total-count.js.map