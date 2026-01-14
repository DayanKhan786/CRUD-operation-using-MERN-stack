import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import route from "./routes/userRoute.js"
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:3000"
}));
app.use(express.json());
app.use("/api/users", route);


const PORT =  process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;


mongoose
.connect(MONGOURL)
.then(()=>{
    console.log("DB connected successfully.")
    app.listen(PORT,()=>{
        console.log(`Server is running on port : ${PORT}`)
    });
})
.catch((error)=> console.error("MongoDB connection failed:",error.message));

