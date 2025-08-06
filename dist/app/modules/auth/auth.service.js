"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const config_1 = __importDefault(require("../../../config"));
const api_error_1 = __importDefault(require("../../../errors/api-error"));
const jwt_helpers_1 = require("../../../helpers/jwt-helpers");
const encrypt_decrypt_1 = require("../../../utils/encrypt-decrypt");
const axios_1 = __importDefault(require("axios"));
const http_status_1 = __importDefault(require("http-status"));
const qs_1 = __importDefault(require("qs"));
const otp_service_1 = require("../otp/otp.service");
const user_model_1 = require("../user/user.model");
const user_utils_1 = require("../user/user.utils");
const signUpService = async (payload) => {
    const isExist = await user_model_1.User.isUserExists({ email: payload.email });
    if (isExist) {
        throw new api_error_1.default(http_status_1.default.CONFLICT, 'User already exists, please login');
    }
    const newUser = new user_model_1.User({
        ...payload,
    });
    return await newUser.save();
};
const loginService = async (payload) => {
    const { email, password } = payload;
    const isExist = await user_model_1.User.isUserExists({ email: email });
    if (!isExist) {
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User does not exist');
    }
    const isMatched = await user_model_1.User.isPasswordMatch(password, isExist?.password);
    if (!isMatched) {
        throw new api_error_1.default(http_status_1.default.CONFLICT, "Password doesn't match'");
    }
    const { _id: id } = isExist;
    const accessToken = jwt_helpers_1.JwtHelpers.generateJwtToken({
        email: isExist.email,
        role: isExist.role,
    }, config_1.default.jwt.jwt_secret, config_1.default.jwt.jwt_expires_in);
    const refreshToken = jwt_helpers_1.JwtHelpers.generateJwtToken({
        email: isExist.email,
        role: isExist.role,
    }, config_1.default.jwt.jwt_refresh_secret, config_1.default.jwt.jwt_refresh_expires_in);
    await user_model_1.User.findByIdAndUpdate({ _id: id }, { refreshToken });
    return {
        accessToken,
        refreshToken,
    };
};
const googleAuthService = async (payload) => {
    const { code, role } = payload;
    const response = await axios_1.default.post('https://oauth2.googleapis.com/token', qs_1.default.stringify({
        code,
        client_id: config_1.default.google_oauth.clientId,
        client_secret: config_1.default.google_oauth.clientSecret,
        redirect_uri: config_1.default.google_oauth.redirectUri,
        grant_type: 'authorization_code',
    }));
    const { access_token } = response.data;
    const userInfoResponse = await axios_1.default.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: {
            Authorization: `Bearer ${access_token}`,
        },
    });
    const existUser = await user_model_1.User.isUserExists({
        email: userInfoResponse.data.email,
    });
    if (!existUser) {
        const newGoogleUser = new user_model_1.User({
            email: userInfoResponse.data.email,
            firstName: userInfoResponse.data.given_name,
            lastName: userInfoResponse.data.family_name,
            password: Math.random().toString(36).slice(-8),
            role,
        });
        const savedUser = await newGoogleUser.save();
        if (!savedUser) {
            throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to create user');
        }
        const otpResponse = await otp_service_1.OtpService.sendEmailOtpService(savedUser.email);
        if (!otpResponse) {
            throw new api_error_1.default(http_status_1.default.INTERNAL_SERVER_ERROR, 'Failed to send otp!');
        }
        return {
            otp: (0, encrypt_decrypt_1.decrypt)(otpResponse.otp),
        };
    }
    const tokenData = {
        id: existUser.id,
        firstName: existUser.firstName,
        lastName: existUser.lastName,
        email: existUser.email,
        role: existUser.role,
    };
    const token = jwt_helpers_1.JwtHelpers.generateJwtToken(tokenData, config_1.default.jwt.jwt_secret, config_1.default.jwt.jwt_expires_in);
    const refreshToken = jwt_helpers_1.JwtHelpers.generateJwtToken(tokenData, config_1.default.jwt.jwt_refresh_secret, config_1.default.jwt.jwt_refresh_expires_in);
    return {
        accessToken: token,
        refreshToken,
    };
};
const refreshTokenService = async (token) => {
    let verifiedToken = null;
    verifiedToken = (0, user_utils_1.decodedUser)(token, config_1.default.jwt.jwt_refresh_secret);
    if (!verifiedToken) {
        throw new api_error_1.default(http_status_1.default.FORBIDDEN, 'Invalid refresh token');
    }
    const { email } = verifiedToken;
    const isUserExist = await user_model_1.User.isUserExists({ email });
    if (!isUserExist) {
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User does not exist');
    }
    const newAccessToken = jwt_helpers_1.JwtHelpers.generateJwtToken({
        email: isUserExist.email,
        role: isUserExist.role,
    }, config_1.default.jwt.jwt_secret, config_1.default.jwt.jwt_expires_in);
    return {
        accessToken: newAccessToken,
    };
};
const logoutService = async (id) => {
    const isUserExist = await user_model_1.User.isUserExists({ _id: id });
    if (!isUserExist) {
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User does not exist');
    }
    await user_model_1.User.findByIdAndUpdate({ _id: id }, { refreshToken: '' });
};
exports.AuthService = {
    signUpService,
    loginService,
    googleAuthService,
    refreshTokenService,
    logoutService,
};
//# sourceMappingURL=auth.service.js.map