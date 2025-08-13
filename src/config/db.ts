import mongoose from "mongoose"
import "dotenv/config"
import { log } from "node:console"

export const connectDB = async (): Promise<void> => {
    const MONGODB_URL = process.env.MONGODB_URL
    if (!MONGODB_URL) {
        console.error("Missing MONGODB-URL in env")
        throw new Error("Missing MONGODB-URL ");
    }

    try {
        await mongoose.connect(MONGODB_URL)
        console.log("Connected to DB");  
    }
    catch  (err: unknown) {
        console.error("Erroe connecting to DB", err)
        throw err
    }
}