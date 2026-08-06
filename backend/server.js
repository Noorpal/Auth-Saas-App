import express from "express"
import { PORT } from "./config/env.js";
import connectToDatabase from "./database/mongoDB.js";
const app = express();

app.get('/',(req, res) => {
    res.send("App is working")
})

app.listen(process.env.PORT, async () => {
    console.log(`App is running on port ${PORT}`)

    await connectToDatabase()
})

export default app;