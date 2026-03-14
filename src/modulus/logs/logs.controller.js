import express from "express"
import { inserdata } from "./logs.service.js"

const logrouter=express.Router()


logrouter.post("/log",async (req,res)=>{
    const result=await inserdata(req.body)
    return res.status(201).json({msg:"created ya 70b",result})
})





export default logrouter