"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const enums_1 = require("../../enums");
const send_response_1 = __importDefault(require("../../shared/send-response"));
const notFoundHandler = (req, res) => {
    return (0, send_response_1.default)(res, {
        status: enums_1.ResponseStatus.FAILED,
        statusCode: http_status_1.default.NOT_FOUND,
        success: false,
        message: 'Resource not found',
    });
};
exports.default = notFoundHandler;
//# sourceMappingURL=not-found-handler.js.map