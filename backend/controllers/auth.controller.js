import mongoose from "mongoose";
import bcrypt from "bcryptjs"

import User from "../models/user.model.js";


export const signUp = async (req, res) => {
    const session = await mongoose.startSession();

    session.startTransaction()

    try {
        const { name, email, password } = req.body;

        if (!name || !email || password) {
            return res.status(422).json({ error: "Please add all data" })
        }

        const existingUser = User.findOne({ email })

        //checking existing User
        if (existingUser) {
            const error = new Error("User already exists")
            error.statusCode = 422
            return error
        }

        //hashing password

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = User.create([{
            name, email, password: hashedPassword
        }], { session })

        await session.commitTransaction;
        session.endSession()

    } catch (error) {
        await session.abortTransaction
        session.endSession()
        console.log(error)
    }

}