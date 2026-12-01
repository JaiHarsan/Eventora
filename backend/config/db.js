
import mongoose from "mongoose";

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas connected successfully")
    }
    catch (error) {
    console.log("Database connection failed");
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);

    if (error.reason?.servers) {
        console.log("Server details:");
        console.dir(error.reason.servers, { depth: 3 });
    }

    process.exit(1);
}
}

export default connectDB