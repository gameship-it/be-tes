"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.limiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const limiter = (minutes, limit) => {
    return (0, express_rate_limit_1.default)({
        windowMs: minutes * 60 * 1000,
        max: limit,
        standardHeaders: true,
        legacyHeaders: false,
    });
};
exports.limiter = limiter;
//# sourceMappingURL=rate-limit.js.map