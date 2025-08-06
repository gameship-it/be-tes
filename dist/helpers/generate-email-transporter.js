"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateMailTransporter = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const generateMailTransporter = (user, pass) => nodemailer_1.default.createTransport({
    service: 'gmail',
    auth: {
        user,
        pass,
    },
});
exports.generateMailTransporter = generateMailTransporter;
//# sourceMappingURL=generate-email-transporter.js.map