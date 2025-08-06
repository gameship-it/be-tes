import { IUserSchema } from './user.interface';
import { ObjectId } from 'mongoose';
export declare const UserService: {
    getSingleUserService: (payload: Record<string, unknown>) => Promise<IUserSchema | null>;
    userUpdateService: (id: ObjectId, payload: Record<string, unknown>) => Promise<unknown>;
};
//# sourceMappingURL=user.service.d.ts.map