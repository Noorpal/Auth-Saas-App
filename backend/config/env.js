import {config} from "dotenv";


config({
    path: "./.env",
})

export const {
    PORT, DB_KEY, JWT_SECRET, JWT_EXPIRES_IN,
} = process.env;


