import express from "express"

const app = express();

app.get('/',(req, res) => {
    res.send("App is working")
})

app.listen(5000, () => {
    console.log("App is running on PORT 5000")
})

export default app;