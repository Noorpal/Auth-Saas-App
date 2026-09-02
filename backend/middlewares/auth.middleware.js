import jwt from "jsonwebtoken"

import { JWT_SECRET } from "../config/env.js"

import User from "../models/user.model.js"

// 1. Get token from req.headers.authorization
// 2. Check if token exists and starts with "Bearer"
// 3. Remove "Bearer " from the token string
// 4. Verify token using JWT_SECRET
// 5. Use decoded userId to find user
// 6. Attach user to req.user
// 7. Call next()

export const protect = async (req, res, next) => {
    try {
        //get the jwt token and verify it

        const tokenHeader = req.headers.authorization

        //console.log(req.headers.authorization)
        //cheching if the tokenHEader really existes or not
        /*
        if (!tokenHeader) {
            console.log("no header token found")
            return res.status(404).json(
                {
                    message: "no token header found"
                })
        }

        if(tokenHeader.split(" ")[0] === "Bearer"){
            
            token = tokenHeader.split(" ")[1]
        }
        */

        if(!tokenHeader || !tokenHeader.startsWith("Bearer ")){
            //console.log("no token header found || it doesn't start with Bearer")
            return res.status(401).json(
                {
                    success: false,
                    message: "no token found"
                })
        }

        const token = tokenHeader.split(" ")[1]

        //console.log(`this is the split token ${token}`)

        //const test = "sndfoieaornsdkjfsajdfoasdf"

        const decoded = jwt.verify(token, JWT_SECRET)
        /*
        there is no need to check decoded because it'll automatically return or jump to catch block if verification fails i.e. false output
        
        if(!decoded){
            console.log(`token and secret are different token${token} secret${JWT_SECRET}`)
            return res.status(401).json("User not authorised")
            }
            */
           
           
        //console.log(decoded)
        const user = await User.findById(decoded.userId).select("-password");

        
        if(!user){
            return res.status(401).json({
                success: false,
                message: "User not authorised",
            })
        }
        
        //console.log(user.name)

        req.user = user;

        return next()
        // return res.json({
        //     message: "middleware reached",
        //     data: {
        //         name: user.name,
        //         email: user.email
        //     },
        // })

        

    } catch (error) {
        //console.log(error)
        return res.status(401).json({
            success: false,
            message: "User not authorised"
        })
    }
}