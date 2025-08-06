"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const winston_1 = require("winston");
const logger_transports_1 = require("./logger-transports");
exports.logger = (0, winston_1.createLogger)({
    transports: [logger_transports_1.consoleTransport, logger_transports_1.errorFileTransport, logger_transports_1.infoFileTransport],
});
//# sourceMappingURL=logger.js.map