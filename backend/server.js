import express from "express"
import { PORT } from "./config/env.js";
import connectToDatabase from "./database/mongoDB.js";
import authRouter from "./routes/auth.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRouter)

app.get('/',(req, res) => {
    res.send("App is working")
})

app.listen(PORT, async () => {
    console.log(`App is running on port ${PORT}`)

    await connectToDatabase()
})

export default app;