import express, { Express } from "express"
import "dotenv/config"
import { userRouter } from "./routes/userRoutes";
import { connectDB } from "./config/db";

const app: Express = express();
const port = process.env.PORT
connectDB

app.use(express.json())
app.use("/api", userRouter)

app.listen(port, () => {
    console.log(`Our Port is here`, new Date().toDateString())
})
