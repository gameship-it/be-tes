"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const auth_service_1 = require("./auth.service");
const catch_async_1 = __importDefault(require("../../../shared/catch-async"));
const api_error_1 = __importDefault(require("../../../errors/api-error"));
const send_response_1 = __importDefault(require("../../../shared/send-response"));
const enums_1 = require("../../../enums");
const config_1 = __importDefault(require("../../../config"));
const otp_service_1 = require("../otp/otp.service");
const encrypt_decrypt_1 = require("../../../utils/encrypt-decrypt");
const signUpController = (0, catch_async_1.default)(async (req, res) => {
    const { ...payload } = req.body;
    const signUpResponse = await auth_service_1.AuthService.signUpService(payload);
    if (!signUpResponse) {
        throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to sign up!');
    }
    const otpResponse = await otp_service_1.OtpService.sendEmailOtpService(signUpResponse.email);
    if (!otpResponse) {
        throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to send otp!');
    }
    (0, send_response_1.default)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        status: enums_1.ResponseStatus.SUCCESS,
        message: 'Account created successfully',
        data: {
            otp: (0, encrypt_decrypt_1.decrypt)(otpResponse.otp),
        },
    });
});
const loginController = (0, catch_async_1.default)(async (req, res) => {
    const { ...loginData } = req.body;
    const result = await auth_service_1.AuthService.loginService(loginData);
    const { refreshToken, accessToken } = result;
    const cookieOptions = {
        httpOnly: true,
        secure: config_1.default.env === 'production',
        maxAge: 1000 *
            60 *
            60 *
            24 *
            parseInt(config_1.default.jwt.jwt_refresh_expires_in),
    };
    res.cookie('refresh_token', refreshToken, cookieOptions);
    if (!result) {
        throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to login!');
    }
    (0, send_response_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        status: enums_1.ResponseStatus.SUCCESS,
        message: 'Login successful',
        data: {
            accessToken,
            refreshToken,
        },
    });
});
const googleAuthController = (0, catch_async_1.default)(async (req, res) => {
    const { ...payload } = req.body;
    const result = await auth_service_1.AuthService.googleAuthService(payload);
    if (!result) {
        throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to login!');
    }
    const cookieOptions = {
        httpOnly: true,
        secure: config_1.default.env === 'production',
    };
    res.cookie('refresh_token', result.refreshToken, cookieOptions);
    (0, send_response_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        status: enums_1.ResponseStatus.SUCCESS,
        message: result.accessToken
            ? 'Login successful'
            : 'User created successfully',
        data: result,
    });
});
const refreshTokenController = (0, catch_async_1.default)(async (req, res) => {
    const { refresh_token } = req.cookies;
    const result = await auth_service_1.AuthService.refreshTokenService(refresh_token);
    const cookieOptions = {
        httpOnly: true,
        secure: config_1.default.env === 'production',
    };
    res.cookie('refresh_token', refresh_token, cookieOptions);
    if (!result) {
        throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to login!');
    }
    (0, send_response_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Login successful',
        status: enums_1.ResponseStatus.SUCCESS,
        data: result,
        links: {
            home: `/`,
        },
    });
});
const logoutController = (0, catch_async_1.default)(async (req, res) => {
    const user = req.user;
    if (!user)
        throw new api_error_1.default(http_status_1.default.BAD_REQUEST, 'Invalid request');
    else {
        let accessToken = req.headers.authorization?.split(' ')[1];
        const refreshToken = req.cookies.refresh_token;
        if (accessToken && req.headers.authorization) {
            accessToken = '';
            res.setHeader('authorization', `Bearer ${accessToken}`);
        }
        if (refreshToken) {
            res.clearCookie('refresh_token');
        }
        req.user = null;
        await auth_service_1.AuthService.logoutService(user.userId);
        (0, send_response_1.default)(res, {
            statusCode: http_status_1.default.OK,
            success: true,
            status: enums_1.ResponseStatus.SUCCESS,
            message: 'Logout successfully',
            data: {
                accessToken,
                refreshToken: req.cookies.refresh_token,
                user: req.user,
            },
        });
    }
});
exports.AuthController = {
    signUpController,
    loginController,
    refreshTokenController,
    logoutController,
    googleAuthController,
};
//# sourceMappingURL=auth.controller.js.map