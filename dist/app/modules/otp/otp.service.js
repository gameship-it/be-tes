"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpService = void 0;
const encrypt_decrypt_1 = require("../../../utils/encrypt-decrypt");
const otp_model_1 = require("./otp.model");
const config_1 = __importDefault(require("../../../config"));
const user_service_1 = require("../user/user.service");
const generate_otp_template_1 = require("../../../helpers/generate-otp-template");
const generate_email_transporter_1 = require("../../../helpers/generate-email-transporter");
const generateOTP = () => {
    const otp = Math.floor(1000 + Math.random() * 9000);
    const encryptedOtp = (0, encrypt_decrypt_1.encrypt)(otp.toString());
    return {
        otp,
        encryptedOtp,
    };
};
const findOtp = async (filter) => {
    const otp = await otp_model_1.OTP.findOne(filter).lean();
    return otp;
};
const deleteOtp = async (filter) => {
    await otp_model_1.OTP.deleteOne(filter);
};
const sendEmailOtpService = async (email) => {
    const userExist = await user_service_1.UserService.getSingleUserService({ email });
    if (!userExist) {
        throw new Error('User not found');
    }
    const { _id } = userExist;
    const { otp, encryptedOtp } = generateOTP();
    const mailOptions = {
        from: config_1.default.mail_config.user,
        to: email,
        subject: 'Verify your email',
        html: (0, generate_otp_template_1.generateNewOTPTemplate)(otp),
    };
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const newOtpVerification = new otp_model_1.OTP({
        userId: _id,
        otp: encryptedOtp,
        createdAt: new Date(),
        expiresAt,
    });
    const transport = (0, generate_email_transporter_1.generateMailTransporter)(config_1.default.mail_config.user, config_1.default.mail_config.password);
    let savedOtp = null;
    await transport.sendMail(mailOptions).then(async () => {
        savedOtp = await newOtpVerification.save();
    });
    return savedOtp;
};
exports.OtpService = {
    generateOTP,
    findOtp,
    deleteOtp,
    sendEmailOtpService,
};
//# sourceMappingURL=otp.service.js.map