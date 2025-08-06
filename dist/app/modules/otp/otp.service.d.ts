import { IOTPSchema } from './otp.interface';
export declare const OtpService: {
    generateOTP: () => {
        otp: number;
        encryptedOtp: string;
    };
    findOtp: (filter: Record<string, unknown>) => Promise<(import("mongoose").FlattenMaps<IOTPSchema> & Required<{
        _id: import("mongoose").FlattenMaps<import("mongoose").Schema.Types.ObjectId>;
    }> & {
        __v: number;
    }) | null>;
    deleteOtp: (filter: Record<string, unknown>) => Promise<void>;
    sendEmailOtpService: (email: string) => Promise<IOTPSchema | null>;
};
//# sourceMappingURL=otp.service.d.ts.map