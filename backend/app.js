import express from "express"
import cors from "cors"
const app=express();
app.use(express.json());
app.use(cors());
import dotenv from "dotenv"
import userRoutes from "./router/userrouter.js";


dotenv.config();
import connection from "./connection.js"
app.use("/api/users", userRoutes); 

app.get("/api",(req,res)=>{
    res.json({message:"Hello from the API"})
})

connection();

app.listen(4000,()=>{
    console.log("Server is running on port 4000")
})
