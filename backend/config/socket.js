
import { Server } from "socket.io";
import socketAuth from "../middleware/socketAuth.js";

let io;

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: [
                "http://localhost:5173",
                "http://localhost:5174"
            ],
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    // Authenticate socket connection
    io.use(socketAuth);

    io.on("connection", (socket) => {
        const userId = socket.user.id;

        // Join private user room
        socket.join(`user:${userId}`);

        console.log("User connected:", userId);
        console.log("Socket ID:", socket.id);

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO has not been initialized");
    }

    return io;
};
