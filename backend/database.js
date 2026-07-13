import mongoose from "mongoose"
import { config } from "./confg.js"

mongoose.connect(config.db.URI)

const connection = mongoose.connection;

connection.once("open", ()=>{
    console.log("DB is connected")
})
connection.on("disconected", ()=>{
    console.log("DB is disconnected")
})
connection.once("error", ()=>{
    console.log(error + "DB connection error")
})

