import mongoose from "mongoose"

import { DB_KEY } from "../config/env.js"

if(!DB_KEY){
    throw new Error("Please define a MONGODB_KEY")
}

const connectToDatabase = async () => {
    try{
        await mongoose.connect(DB_KEY)

        console.log('connected to databse')

    }catch(error){
        console.log(`Error connecting to database ${error}`)
    }
}

export default connectToDatabase;