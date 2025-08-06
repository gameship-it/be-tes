import { transports } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
declare const consoleTransport: transports.ConsoleTransportInstance;
declare const errorFileTransport: DailyRotateFile;
declare const infoFileTransport: DailyRotateFile;
export { consoleTransport, errorFileTransport, infoFileTransport };
//# sourceMappingURL=logger-transports.d.ts.map