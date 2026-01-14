import express from "express"

import { create, deleteUser, getAllUsers, getUserById, update  } from "../controller/userController.js"

const route = express.Router();

route.get("/test",(req,res)=> {
    res.send("Router Connected")
});


route.post("/",create);  //create
route.get("/", getAllUsers); //getusers
route.get("/:id", getUserById); //get one
route.put("/:id", update);
route.delete("/:id", deleteUser)//delete


export default route;
