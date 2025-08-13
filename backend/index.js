import dotenv from "dotenv"
dotenv.config();
import express from "express"
import cors from "cors"

import connectDB from "./config/db.js";
import router from "./my_routes/main.js";

const app=express();
app.use(cors(),express.json());

connectDB();


app.use("/",router);
const PORT = process.env.PORT;
app.listen(PORT,()=>console.log(" server is running on ",PORT));


/*

root folder =>  backend 

backend / config       =>  db.js        DB connection
backend / models       =>  auth.js      DB schema and model
backend / controllers  =>  app.js       Full implementaions of all Routes 
backend / myroutes     =>  main.js      Calling all Routes

backend / indes.js                      Root of Backend


*/