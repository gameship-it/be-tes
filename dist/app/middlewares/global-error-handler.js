"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const zod_1 = require("zod");
const config_1 = __importDefault(require("../../config"));
const api_error_1 = __importDefault(require("../../errors/api-error"));
const handle_cast_error_1 = __importDefault(require("../../errors/handle-cast-error"));
const handle_validation_error_1 = __importDefault(require("../../errors/handle-validation-error"));
const handle_zod_error_1 = __importDefault(require("../../errors/handle-zod-error"));
const logger_1 = require("../../shared/logger");
const globalErrorHandler = (error, req, res, next) => {
    if (!error) {
        next();
    }
    if (req.file) {
        const filePath = path_1.default.join(__dirname, '..', '..', 'public', req.file.fieldname, req.file.filename);
        fs_1.default.unlink(filePath, unlinkErr => {
            if (unlinkErr) {
                logger_1.logger.log('Error while deleting the file:', unlinkErr);
            }
        });
    }
    if (req.files) {
        const files = {
            data: req.files,
            [Symbol.iterator]: function () {
                let index = 0;
                const data = this.data;
                return {
                    next: function () {
                        if (Array.isArray(data)) {
                            return index < data.length
                                ? { value: data[index++], done: false }
                                : { done: true };
                        }
                        return { done: true };
                    },
                };
            },
        };
        for (const file of files) {
            if (file) {
                fs_1.default.unlinkSync(file.path);
            }
        }
    }
    if (config_1.default.env === 'development') {
        console.log(`🐱‍🏍 globalErrorHandler ~~`, { error });
    }
    else {
        logger_1.logger.error(`🐱‍🏍 globalErrorHandler ~~`, error);
    }
    let statusCode = 500;
    let message = 'Something went wrong !';
    let errorMessages = [];
    if (error?.name === 'ValidationError') {
        const simplifiedError = (0, handle_validation_error_1.default)(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error.name === 'CastError') {
        const simplifiedError = (0, handle_cast_error_1.default)(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error instanceof zod_1.ZodError) {
        const simplifiedError = (0, handle_zod_error_1.default)(error);
        statusCode = simplifiedError.statusCode;
        message = simplifiedError.message;
        errorMessages = simplifiedError.errorMessages;
    }
    else if (error instanceof api_error_1.default) {
        statusCode = error?.statusCode;
        message = error.message;
        errorMessages = error?.message
            ? [
                {
                    path: '',
                    message: error?.message,
                },
            ]
            : [];
    }
    else if (error instanceof Error) {
        message = error?.message;
        errorMessages = error?.message
            ? [
                {
                    path: '',
                    message: error?.message,
                },
            ]
            : [];
    }
    res.status(statusCode).json({
        success: false,
        message: message,
        errorMessages: errorMessages,
        stack: config_1.default.env !== 'production' ? error?.stack : undefined,
    });
};
exports.default = globalErrorHandler;
//# sourceMappingURL=global-error-handler.js.map