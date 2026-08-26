import Router from "express"
import { getMe, signIn, signUp } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.get('/', (req, res) => {
    res.send( {title: 'Welcome to Auth'}   
    )
})

authRouter.post("/signup", signUp);
authRouter.post("/signin", signIn);

//test
authRouter.get("/me", protect, getMe)

export default authRouter;