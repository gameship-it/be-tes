"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const user_service_1 = require("./user.service");
const mongoose_1 = __importDefault(require("mongoose"));
const catch_async_1 = __importDefault(require("../../../shared/catch-async"));
const api_error_1 = __importDefault(require("../../../errors/api-error"));
const send_response_1 = __importDefault(require("../../../shared/send-response"));
const enums_1 = require("../../../enums");
const getSingleUserController = (0, catch_async_1.default)(async (req, res) => {
    const { id } = req.params;
    const { userId } = req.user;
    if (id !== userId) {
        throw new api_error_1.default(http_status_1.default.UNAUTHORIZED, 'Unauthorized access');
    }
    const result = await user_service_1.UserService.getSingleUserService({
        _id: new mongoose_1.default.Types.ObjectId(id),
    });
    if (!result) {
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    }
    (0, send_response_1.default)(res, {
        status: enums_1.ResponseStatus.SUCCESS,
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'User retrieved successfully',
        data: result,
    });
});
exports.UserController = {
    getSingleUserController,
};
//# sourceMappingURL=user.controller.js.map