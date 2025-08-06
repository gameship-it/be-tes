import { Server } from 'http'
import { Socket, Server as SocketIOServer } from 'socket.io'

/**
 * @summary Socket starter
 * @param {httpServer} server
 * */
const socket = (server: Server) => {
  const io = new SocketIOServer(server, {
    cors: {
      origin: '*', // Replace with your frontend URL
      methods: ['GET', 'POST', 'DELETE', 'PATCH'],
    },
  })

  io.on('connection', (socket: Socket) => {
    console.log('User connected')

    socket.on('disconnect', () => {
      console.log('User disconnected: ' + socket.id)
    })
  })

  return {
    io,
  }
}

export default socket
