"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomBase32 = void 0;
const crypto_1 = __importDefault(require("crypto"));
const hi_base32_1 = require("hi-base32");
const generateRandomBase32 = () => {
    const buffer = crypto_1.default.randomBytes(15);
    const base32 = (0, hi_base32_1.encode)(buffer).replace(/=/g, '').substring(0, 24);
    return base32;
};
exports.generateRandomBase32 = generateRandomBase32;
//# sourceMappingURL=generate-random-base32.js.map