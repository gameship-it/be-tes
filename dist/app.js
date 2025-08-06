"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const global_error_handler_1 = __importDefault(require("./app/middlewares/global-error-handler"));
const not_found_handler_1 = __importDefault(require("./app/middlewares/not-found-handler"));
const index_1 = require("./app/routes/index");
const express_1 = __importDefault(require("express"));
const middleware_1 = __importDefault(require("./middleware"));
const app = (0, express_1.default)();
(0, middleware_1.default)(app);
app.get('/', (_req, res) => {
    res.redirect('/api/v1/health');
});
app.get('/api/v1/health', (_req, res) => {
    const healthcheck = {
        uptime: process.uptime(),
        message: 'OK',
        timestamp: Date.now(),
    };
    try {
        res.send(healthcheck);
    }
    catch (error) {
        healthcheck.message = error.message;
        res.status(503).send();
    }
});
app.use('/api/v1', index_1.RootRoutes);
app.use(global_error_handler_1.default);
app.use(not_found_handler_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map