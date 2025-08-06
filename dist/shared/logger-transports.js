"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.infoFileTransport = exports.errorFileTransport = exports.consoleTransport = void 0;
const winston_1 = require("winston");
const log_levels_1 = require("./log-levels");
const path_1 = __importDefault(require("path"));
const winston_daily_rotate_file_1 = __importDefault(require("winston-daily-rotate-file"));
const myFormat = winston_1.format.printf(({ level, message, label, timestamp }) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    return `${date.toDateString()} ${hours}:${minutes}:${seconds} [${label}] ${level}: ${message}`;
});
const consoleTransport = new winston_1.transports.Console({
    level: 'http',
    format: myFormat,
});
exports.consoleTransport = consoleTransport;
const loggerTransport = (filename, level) => {
    return new winston_daily_rotate_file_1.default({
        level: level || log_levels_1.LOG_LEVELS.ERROR,
        format: myFormat,
        filename: filename ||
            path_1.default.join(process.cwd(), 'logs', 'winston', 'error_logs', '-%DATE%-error.log'),
        datePattern: 'YYYY-MM-DD-HH',
        zippedArchive: true,
        maxSize: '20m',
        maxFiles: '14d',
    });
};
const errorFileTransport = loggerTransport(path_1.default.join(process.cwd(), 'logs', 'winston', 'error_logs', '-%DATE%-error.log'), log_levels_1.LOG_LEVELS.ERROR);
exports.errorFileTransport = errorFileTransport;
const infoFileTransport = loggerTransport(path_1.default.join(process.cwd(), 'logs', 'winston', 'info_logs', '-%DATE%-info.log'), log_levels_1.LOG_LEVELS.INFO);
exports.infoFileTransport = infoFileTransport;
//# sourceMappingURL=logger-transports.js.map