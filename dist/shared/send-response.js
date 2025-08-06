"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sendResponse = (res, data) => {
    const responseData = {
        statusCode: data.statusCode,
        success: data.success,
        status: data.status,
        message: data.message,
        meta: data.meta,
        data: data.data,
        links: data.links,
    };
    res.status(responseData.statusCode).json(responseData);
};
exports.default = sendResponse;
//# sourceMappingURL=send-response.js.map