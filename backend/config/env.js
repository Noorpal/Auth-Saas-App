import {config} from "dotenv";


config({
    path: "./.env",
})

export const {
    PORT, DB_KEY,
} = process.env;


