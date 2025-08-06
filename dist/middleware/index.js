"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const compression_1 = __importDefault(require("compression"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const applyMiddlewares = (app) => {
    app.use((0, helmet_1.default)());
    app.use((0, compression_1.default)({
        level: 6,
        threshold: 1024,
        filter: (req, res) => {
            if (req.headers['cache-control'] &&
                req.headers['cache-control'].includes('no-transform')) {
                return false;
            }
            return compression_1.default.filter(req, res);
        },
    }));
    app.use((0, cookie_parser_1.default)());
    app.use((0, cors_1.default)({
        origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
        credentials: true,
    }));
    app.use(express_1.default.json());
    app.use(express_1.default.urlencoded({ extended: true }));
    app.use(express_1.default.static('public'));
};
exports.default = applyMiddlewares;
//# sourceMappingURL=index.js.map