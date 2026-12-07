
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        console.log("Eventora socket authentication started");

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.log("JWT_SECRET is missing in backend .env");
            return next(new Error("Server authentication configuration error"));
        }

        // Get cookies from Socket.IO handshake
        const cookieHeader = socket.handshake.headers.cookie || "";

        console.log("Cookie received:", cookieHeader ? "Yes" : "No");

        // Find token cookie
        const tokenCookie = cookieHeader
            .split(";")
            .map((cookie) => cookie.trim())
            .find((cookie) => cookie.startsWith("token="));

        if (!tokenCookie) {
            console.log("Token cookie not found");

            return next(new Error("Authentication required"));
        }

        // Extract token
        const token = decodeURIComponent(
            tokenCookie.substring("token=".length)
        );

        if (!token) {
            return next(new Error("Authentication required"));
        }

        // Verify JWT using the same secret used during login
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach authenticated user
        socket.user = decoded;

        console.log("JWT verified successfully");
        console.log("Authenticated user:", socket.user.id);

        next();

    } catch (error) {
        console.error("Socket authentication error:", error.message);

        return next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
