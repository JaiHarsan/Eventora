
import "dotenv/config";
import dns from "node:dns";
import { createServer } from "node:http";

import app from "./app.js";
import connectDB from "./config/db.js";
import { initSocket } from "./config/socket.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const PORT = process.env.PORT || 5000;

const server = createServer(app);

initSocket(server);

async function startServer() {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on Port ${PORT}`);
            console.log("Socket.IO server is ready");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
