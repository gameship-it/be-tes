import { Types } from 'mongoose';
import { Model, ObjectId } from 'mongoose';
export type IUserSchema = {
    _id: ObjectId;
    id: string;
    googleId?: string;
    linkedinId?: string;
    role: 'employer' | 'candidate';
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    refreshToken?: string;
    isEmailVerified: boolean;
    isBlocked: boolean;
    lastLoginAt?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    employerId?: Types.ObjectId | undefined;
    candidateId?: Types.ObjectId | undefined;
};
export type IUserMethods = {
    isUserExists(obj: {
        _id?: ObjectId;
        email?: string;
    }): Promise<Partial<IUserSchema> | null>;
    isPasswordMatch(givenPassword: string, savedPassword: string): Promise<boolean>;
};
export type UserModel = {
    isUserExists(obj: {
        _id?: ObjectId;
        email?: string;
    }): Promise<Pick<IUserSchema, '_id' | 'id' | 'firstName' | 'lastName' | 'email' | 'password' | 'refreshToken' | 'role' | 'isBlocked' | 'isEmailVerified'> | null>;
    isPasswordMatch(givenPassword: string, savedPassword: string): Promise<boolean>;
} & Model<IUserSchema, Record<string, unknown>, IUserMethods>;
//# sourceMappingURL=user.interface.d.ts.map