"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpValidation = void 0;
const zod_1 = require("zod");
const verifyOtpValidation = zod_1.z.object({
    body: zod_1.z.object({
        otp: zod_1.z
            .string()
            .trim()
            .length(4, 'Must be a 4 digit OTP')
            .regex(/^[0-9]{4}$/, 'Must be a 4 digit OTP with numbers only'),
    }),
});
exports.OtpValidation = {
    verifyOtpValidation,
};
//# sourceMappingURL=otp.validation.js.map