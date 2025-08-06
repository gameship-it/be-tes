import { z } from 'zod';
export declare const OtpValidation: {
    verifyOtpValidation: z.ZodObject<{
        body: z.ZodObject<{
            otp: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>;
};
//# sourceMappingURL=otp.validation.d.ts.map