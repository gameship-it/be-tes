import { ObjectId, Document, Model } from 'mongoose';
export type IOTPSchema = {
    _id: ObjectId;
    otp: string;
    userId: ObjectId;
    createdAt: Date;
    expiresAt: Date;
} & Document;
export type IOTPModel = {
    isOtpExist(key: string, value: string | ObjectId): Promise<IOTPSchema | null>;
} & Model<IOTPSchema>;
//# sourceMappingURL=otp.interface.d.ts.map