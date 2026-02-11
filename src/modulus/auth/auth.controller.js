import express from "express"
import { createAuthorcollection, createbookcollection, createindex, createlogscollection} from "./auth.service.js"



const authrouter = express.Router()

// authrouter.get("/",(req,res)=>{
// res.send("authpage")
// })

// authrouter.post("/signup",async (req,res)=>{
// const result=await signup(req.body)
// return res.status(201).json({msg:"created",result})

// })

authrouter.post("/collection/books",async (req,res)=>{
    
    const result =await createbookcollection()
    
    return res.status(201).json({msg:"created"})
})


authrouter.post("/collection/books/index",async (req,res)=>{
    
    const result =await createindex()
    
    return res.status(201).json({msg:"created"})
})


authrouter.post("/collection/author",async (req,res)=>{
    
    const result =await createAuthorcollection(req.body)
    
    return res.status(201).json({msg:"created",result})
})

authrouter.post("/collection/logs",async (req,res)=>{
    const result=await createlogscollection()
    
    return res.status(201).json({msg:"created"})
})

export default authrouter