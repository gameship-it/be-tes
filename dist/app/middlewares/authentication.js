"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateRoles = exports.checkAuth = void 0;
const config_1 = __importDefault(require("../../config"));
const api_error_1 = __importDefault(require("../../errors/api-error"));
const http_status_1 = __importDefault(require("http-status"));
const user_utils_1 = require("../modules/user/user.utils");
const checkAuth = async (req, _res, next) => {
    try {
        const { refresh_token, access_token } = req.cookies;
        const accessToken = req.headers.authorization?.split(' ')[1] || access_token;
        const token = refresh_token || accessToken;
        if (!token) {
            throw new api_error_1.default(http_status_1.default.UNAUTHORIZED, "You aren't authorized");
        }
        let verifiedUser = null;
        const secret = token === refresh_token
            ? config_1.default.jwt.jwt_refresh_secret
            : config_1.default.jwt.jwt_secret;
        verifiedUser = (0, user_utils_1.decodedUser)(token, secret);
        if (!verifiedUser) {
            throw new api_error_1.default(http_status_1.default.UNAUTHORIZED, "You aren't authorized");
        }
        req.user = verifiedUser;
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.checkAuth = checkAuth;
const authenticateRoles = (...roles) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                throw new api_error_1.default(http_status_1.default.UNAUTHORIZED, 'Unauthorized access!');
            }
            const isValidRole = roles
                .map(role => role.toLowerCase())
                .some(r => req
                .user.roles.map((userRole) => userRole.toLowerCase())
                .includes(r));
            if (!isValidRole) {
                throw new api_error_1.default(http_status_1.default.FORBIDDEN, 'Access denied!');
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.authenticateRoles = authenticateRoles;
//# sourceMappingURL=authentication.js.map