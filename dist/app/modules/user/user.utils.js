"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodedUser = exports.findLastUserId = void 0;
const jwt_helpers_1 = require("../../../helpers/jwt-helpers");
const user_model_1 = require("./user.model");
const findLastUserId = async () => {
    const users = await user_model_1.User.find({})
        .sort({
        createdAt: -1,
    })
        .lean();
    return users[0]?.id;
};
exports.findLastUserId = findLastUserId;
const decodedUser = (token, secret) => {
    const decoded = jwt_helpers_1.JwtHelpers.verifyToken(token, secret);
    return decoded;
};
exports.decodedUser = decodedUser;
//# sourceMappingURL=user.utils.js.map