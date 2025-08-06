import { Server } from 'http';
import { Server as SocketIOServer } from 'socket.io';
declare const socket: (server: Server) => {
    io: SocketIOServer<import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, any>;
};
export default socket;
//# sourceMappingURL=socket.d.ts.map