"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.httpServer = void 0;
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config"));
const socket_1 = __importDefault(require("./lib/socket"));
const logger_1 = require("./shared/logger");
const connection_1 = require("./db/connection");
exports.httpServer = http_1.default.createServer(app_1.default);
process.on('uncaughtException', error => {
    logger_1.logger.error(error);
    process.exit(1);
});
(0, connection_1.connection)(config_1.default.db.uri)
    .then(() => {
    const PORT = config_1.default.port;
    exports.httpServer.listen(PORT, async () => {
        console.log('Server is listening to port: ', PORT);
    });
})
    .then(() => (0, socket_1.default)(exports.httpServer))
    .catch(e => logger_1.logger.error(JSON.stringify(e)));
process.on('unhandledRejection', error => {
    if (exports.httpServer) {
        exports.httpServer.close(() => {
            console.error(error);
            process.exit(1);
        });
    }
    else {
        process.exit(1);
    }
});
process.on('SIGTERM', () => {
    console.log('SIGTERM is received');
    if (exports.httpServer) {
        exports.httpServer.close();
    }
});
//# sourceMappingURL=index.js.map