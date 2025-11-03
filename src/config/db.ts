import mongoose from "mongoose"
import "dotenv/config"


export const connectDB = async (): Promise<void> => {
    const MONGODB_URL = process.env.MONGODB_URL
    if (!MONGODB_URL) {
        console.error("Missing MONGODB-URL in env")
        throw new Error("Missing MONGODB-URL");
    }

    try {
        await mongoose.connect(MONGODB_URL)
        console.log("Connected to DB");  
    }
    catch  (err: unknown) {
        console.error("Error connecting to DB", err)
        throw err
    }
}


