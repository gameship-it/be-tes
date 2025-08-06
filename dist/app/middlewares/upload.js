"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const http_status_1 = __importDefault(require("http-status"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const multer_1 = __importDefault(require("multer"));
const api_error_1 = __importDefault(require("../../errors/api-error"));
var dir = 'public';
const MAX_FILE_SIZE = 1024 * 1024 * 5;
exports.upload = (0, multer_1.default)({
    storage: multer_1.default.diskStorage({
        destination: function (req, file, callback) {
            if (!fs_1.default.existsSync(dir)) {
                fs_1.default.mkdirSync(dir);
            }
            var subDir = `/${file.fieldname}`;
            if (!fs_1.default.existsSync(`${dir}/${subDir}`)) {
                fs_1.default.mkdirSync(`${dir}/${subDir}`);
            }
            callback(null, `${dir}/${subDir}`);
        },
        filename: function (req, file, callback) {
            callback(null, '/' +
                crypto_1.default.randomBytes(2).toString('hex') +
                path_1.default.extname(file.originalname));
        },
    }),
    limits: {
        fileSize: MAX_FILE_SIZE,
    },
    fileFilter: (req, file, callback) => {
        const fileSize = parseInt(req.headers['content-length'], 10);
        if (fileSize > MAX_FILE_SIZE) {
            return callback(new api_error_1.default(http_status_1.default.FORBIDDEN, `File size limit exceeded ${MAX_FILE_SIZE / 1024 ** 2}MB.`));
        }
        callback(null, true);
    },
});
//# sourceMappingURL=upload.js.map