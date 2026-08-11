import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "User name required"],
        trim: true,
        minLenth: 4,
        maxLenth: 50,
    },

    email:{
        type: String,
        required: [true, "email is required"],
        unique: true,
        trim: true,
        lowercase: true,
         match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address'],
    },
    password: {
        type: String,
        required: [true, "User password is required"],
        minLenth: 6,
    }
}, {timestamps: true})

const User = mongoose.model("User", userSchema)

export default User;