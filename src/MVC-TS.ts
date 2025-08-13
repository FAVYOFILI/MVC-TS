import express, { Express } from "express"
import "dotenv/config"
import { userRouter } from "./routes/userRoutes";

const app: Express = express();
const port = process.env.PORT

app.use("/api", userRouter)

app.listen(port, () => {
    console.log(`Our port is here`, new Date().toDateString())
})
