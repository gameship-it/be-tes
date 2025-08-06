"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("./auth.controller");
const auth_validation_1 = require("./auth.validation");
const validate_request_1 = __importDefault(require("../../middlewares/validate-request"));
const authentication_1 = require("../../middlewares/authentication");
const otp_validation_1 = require("../otp/otp.validation");
const otp_controller_1 = require("../otp/otp.controller");
const router = express_1.default.Router();
router
    .post('/register', (0, validate_request_1.default)(auth_validation_1.AuthValidation.signupZodValidation), auth_controller_1.AuthController.signUpController)
    .post('/verify-email', (0, validate_request_1.default)(otp_validation_1.OtpValidation.verifyOtpValidation), otp_controller_1.OtpController.verifyOtpController)
    .post('/login', (0, validate_request_1.default)(auth_validation_1.AuthValidation.loginZodValidation), auth_controller_1.AuthController.loginController)
    .post('/google', (0, validate_request_1.default)(auth_validation_1.AuthValidation.googleAuthZodValidation), auth_controller_1.AuthController.googleAuthController)
    .post('/refresh-token', (0, validate_request_1.default)(auth_validation_1.AuthValidation.refreshTokenZodValidation), auth_controller_1.AuthController.refreshTokenController)
    .get('/logout', authentication_1.checkAuth, auth_controller_1.AuthController.logoutController);
exports.AuthRoutes = router;
//# sourceMappingURL=auth.routes.js.map