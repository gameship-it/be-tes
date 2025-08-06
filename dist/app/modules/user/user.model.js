"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const config_1 = __importDefault(require("../../../config"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const mongoose_1 = require("mongoose");
const user_enum_1 = require("./user.enum");
const user_utils_1 = require("./user.utils");
const UserSchema = new mongoose_1.Schema({
    id: {
        type: String,
        unique: true,
        match: /^user#\d+$/,
        trim: true,
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true,
        trim: true,
    },
    linkedinId: {
        type: String,
        unique: true,
        sparse: true,
        trim: true,
    },
    firstName: {
        type: String,
        trim: true,
        required: true,
    },
    lastName: {
        type: String,
        trim: true,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        trim: true,
        required: true,
    },
    role: {
        type: String,
        enum: user_enum_1.USER_ROLE,
        required: true,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    isBlocked: {
        type: Boolean,
        default: false,
    },
    lastLoginAt: {
        type: Date,
    },
    employerId: {
        type: mongoose_1.Types.ObjectId,
        ref: 'Employer',
    },
    candidateId: {
        type: mongoose_1.Types.ObjectId,
        ref: 'Candidate',
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
UserSchema.index({ email: 1, role: 1 });
UserSchema.index({ role: 1, isBlocked: 1 });
UserSchema.index({ googleId: 1 }, { sparse: true });
UserSchema.index({ linkedinId: 1 }, { sparse: true });
UserSchema.pre('save', async function (next) {
    const user = this;
    if (!user.isModified('password'))
        return next();
    try {
        const lastUserId = await (0, user_utils_1.findLastUserId)();
        if (lastUserId) {
            user.id =
                lastUserId.split('#')[0] +
                    '#' +
                    (parseInt(lastUserId.split('#')[1]) + 1);
        }
        else {
            user.id = 'user#1';
        }
        user.password = await bcrypt_1.default.hash(user.password, Number(config_1.default.bcrypt_salt_round));
        next();
    }
    catch (error) {
        next(error);
    }
});
UserSchema.methods.updateLastLogin = function () {
    this.lastLoginAt = new Date();
    return this.save();
};
UserSchema.static('isUserExists', async function (obj) {
    return this.findOne(obj, {
        _id: 1,
        id: 1,
        password: 1,
        email: 1,
        role: 1,
        isBlocked: 1,
        isEmailVerified: 1,
    }).lean();
});
UserSchema.static('isPasswordMatch', async function (givenPassword, savedPassword) {
    return await bcrypt_1.default.compare(givenPassword, savedPassword);
});
exports.User = (0, mongoose_1.model)('User', UserSchema);
//# sourceMappingURL=user.model.js.map