"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = __importDefault(require("express"));
const authentication_1 = require("../../middlewares/authentication");
const user_controller_1 = require("./user.controller");
const router = express_1.default.Router();
router.get('/:id', authentication_1.checkAuth, user_controller_1.UserController.getSingleUserController);
exports.UserRoutes = router;
//# sourceMappingURL=user.routes.js.map