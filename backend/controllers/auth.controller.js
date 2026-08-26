import mongoose, { mongo } from "mongoose";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

import User from "../models/user.model.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";


export const signUp = async (req, res) => {
    const session = await mongoose.startSession();

    session.startTransaction()

    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(422).json({ error: "Please add all data" })
        }

        const existingUser = await User.findOne({ email })

        //checking existing User
        if (existingUser) {
            return res.status(422).json({ error: "User already exists" });
        }

        //hashing password

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create([{
            name, email, password: hashedPassword
        }], { session })

        const createdUser = newUser[0];

        console.log("newUser:", newUser);
        console.log("newUser id:", newUser.id);
        console.log("newUser[0] id:", newUser[0]._id);

        const token = jwt.sign({
            userId: createdUser.id,
        },
            JWT_SECRET,
            {
                expiresIn: JWT_EXPIRES_IN,
            })

        await session.commitTransaction();


        return res.status(200).json({
            message: "User created successfully",
            user: {
                id: newUser[0]._id,
                name: newUser[0].name,
                email: newUser[0].email,
            },
            token,
        })

    } catch (error) {
        await session.abortTransaction()

        console.log(error)
        return res.status(500).json({
            error: "Something went wrong",
        });

    } finally {
        session.endSession()
    }

}

export const signIn = async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(422).json("email or password is missing")

        }

        const currentUser = await User.findOne({ email })

        if (!currentUser) {
            return res.status(404).json("User does not exist")
        }

        //plain password first, then hashed password
        const isPasswordValid = await bcrypt.compare(password, currentUser.password)
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "credentials are wrong(password)"
            })
        }

        const token = jwt.sign({
            userId: currentUser.id
        },
            JWT_SECRET,
            {
                expiresIn: JWT_EXPIRES_IN
            })

        return res.status(200).json({
            message: "This is the User data",
            success: true,
            user: {
                id: currentUser._id,
                name: currentUser.name,
                email: currentUser.email,
            },
            token
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
}

export const getMe = async (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user,
    })
}