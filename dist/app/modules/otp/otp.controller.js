"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpController = void 0;
const catch_async_1 = __importDefault(require("../../../shared/catch-async"));
const encrypt_decrypt_1 = require("../../../utils/encrypt-decrypt");
const api_error_1 = __importDefault(require("../../../errors/api-error"));
const http_status_1 = __importDefault(require("http-status"));
const user_service_1 = require("../user/user.service");
const send_response_1 = __importDefault(require("../../../shared/send-response"));
const enums_1 = require("../../../enums");
const otp_service_1 = require("./otp.service");
const verifyOtpController = (0, catch_async_1.default)(async (req, res) => {
    const { otp } = req.body;
    const isOtpExist = await otp_service_1.OtpService.findOtp({ otp: (0, encrypt_decrypt_1.encrypt)(otp) });
    if (!isOtpExist)
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, "OTP doesn't exist");
    const isExistUser = await user_service_1.UserService.getSingleUserService({
        _id: isOtpExist.userId,
    });
    if (!isExistUser)
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    if (new Date(Date.now()) > isOtpExist.expiresAt)
        throw new api_error_1.default(http_status_1.default.EXPECTATION_FAILED, 'OTP is expired');
    const isMatchedOtp = otp === (0, encrypt_decrypt_1.decrypt)(isOtpExist.otp);
    if (!isMatchedOtp)
        throw new api_error_1.default(http_status_1.default.CONFLICT, 'Invalid OTP');
    const updatedUser = await user_service_1.UserService.userUpdateService(isExistUser._id, {
        isEmailVerified: true,
    });
    if (!updatedUser)
        throw new api_error_1.default(http_status_1.default.BAD_REQUEST, 'Failed to update user!');
    await otp_service_1.OtpService.deleteOtp({ _id: isOtpExist._id });
    (0, send_response_1.default)(res, {
        success: true,
        statusCode: http_status_1.default.OK,
        status: enums_1.ResponseStatus.SUCCESS,
        message: 'Email verification successful',
    });
});
exports.OtpController = {
    verifyOtpController,
};
//# sourceMappingURL=otp.controller.js.map