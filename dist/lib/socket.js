"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const socket = (server) => {
    const io = new socket_io_1.Server(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST', 'DELETE', 'PATCH'],
        },
    });
    io.on('connection', (socket) => {
        console.log('User connected');
        socket.on('disconnect', () => {
            console.log('User disconnected: ' + socket.id);
        });
    });
    return {
        io,
    };
};
exports.default = socket;
//# sourceMappingURL=socket.js.map