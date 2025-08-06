"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OTP = void 0;
const mongoose_1 = require("mongoose");
const otpSchema = new mongoose_1.Schema({
    otp: {
        type: String,
        required: true,
        trim: true,
        length: 4,
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
    expiresAt: {
        type: Date,
        required: true,
        index: { expireAfterSeconds: 0 },
    },
}, {
    timestamps: false,
    toJSON: {
        virtuals: true,
        getters: true,
    },
});
otpSchema.index({ userId: 1, expiresAt: 1 });
otpSchema.index({ otp: 1, userId: 1 });
otpSchema.static('isOtpExist', async function (key, value) {
    return this.findOne({ [key]: value }).lean();
});
otpSchema.static('deleteExpiredOtps', async function () {
    const result = await this.deleteMany({
        expiresAt: { $lt: new Date() },
    });
    return result.deletedCount || 0;
});
otpSchema.pre('save', async function (next) {
    try {
        const expiredOtps = await exports.OTP.find({
            userId: this.userId,
            expiresAt: { $lt: new Date() },
        });
        if (expiredOtps.length > 0) {
            await exports.OTP.deleteMany({
                userId: this.userId,
                expiresAt: { $lt: new Date() },
            });
        }
        await exports.OTP.deleteMany({
            userId: this.userId,
            _id: { $ne: this._id },
        });
        next();
    }
    catch (error) {
        next(error);
    }
});
otpSchema.methods.isExpired = function () {
    return new Date() > this.expiresAt;
};
otpSchema.methods.isValid = function (inputOtp) {
    return this.otp === inputOtp && !this.isExpired();
};
otpSchema.virtual('remainingMinutes').get(function () {
    const now = new Date();
    const diffMs = this.expiresAt.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60)));
});
exports.OTP = (0, mongoose_1.model)('OTP', otpSchema);
//# sourceMappingURL=otp.model.js.map