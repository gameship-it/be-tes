"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const user_model_1 = require("./user.model");
const api_error_1 = __importDefault(require("../../../errors/api-error"));
const getSingleUserService = async (payload) => {
    const user = await user_model_1.User.isUserExists(payload);
    if (!user)
        throw new api_error_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    return user;
};
const userUpdateService = async (id, payload) => {
    const updatedUser = await user_model_1.User.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    }).lean();
    return updatedUser;
};
exports.UserService = {
    getSingleUserService,
    userUpdateService,
};
//# sourceMappingURL=user.service.js.map