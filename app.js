import express from 'express'
import http from 'http'
import { Server } from 'socket.io'

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static('public'))

io.on('connection', (socket) => {
  console.log('User connected')

  socket.on('chatMessage', (msg) => {
    console.log('Message from client:', msg)

    socket.emit('messageReceived', `Message received: ${msg}`)
  })

  socket.on('disconnect', () => {
    console.log('User disconnected')
  })
})

const PORT = 3000
server.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`)
})
