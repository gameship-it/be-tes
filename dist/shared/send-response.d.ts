import { Response } from 'express';
import { IMeta } from '../interfaces/meta.interface';
import { ResponseStatus } from '../enums';
type IApiResponse<T> = {
    statusCode: number;
    status: ResponseStatus;
    success: boolean;
    message?: string | undefined;
    meta?: IMeta | undefined;
    data?: T | undefined;
    links?: object | undefined;
};
declare const sendResponse: <T>(res: Response, data: IApiResponse<T>) => void;
export default sendResponse;
//# sourceMappingURL=send-response.d.ts.map