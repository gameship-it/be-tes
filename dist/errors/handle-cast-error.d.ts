import mongoose from 'mongoose';
import { IGenericErrorMessage } from '../interfaces/error.interface';
declare const handleCastError: (err: mongoose.Error.CastError) => {
    statusCode: number;
    message: string;
    errorMessages: IGenericErrorMessage[];
};
export default handleCastError;
//# sourceMappingURL=handle-cast-error.d.ts.map