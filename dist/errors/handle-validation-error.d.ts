import mongoose from 'mongoose';
import { IGenericErrorResponse } from '../interfaces/error.interface';
declare const handleValidationError: (err: mongoose.Error.ValidationError) => IGenericErrorResponse;
export default handleValidationError;
//# sourceMappingURL=handle-validation-error.d.ts.map