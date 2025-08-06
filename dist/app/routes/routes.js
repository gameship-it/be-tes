"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const auth_routes_1 = require("../modules/auth/auth.routes");
exports.routes = [
    {
        path: '/auth',
        router: auth_routes_1.AuthRoutes,
    },
];
//# sourceMappingURL=routes.js.map