import express from "express"
import { deletebooks, findbook, findbookbetween, findbyfield, findintegeryear, findmanybooks, findwithskip, firstaggregate, forthaggregate, insermannytdata, insertdata, secondaggregate, thirdaggregate, updatetdata } from "./books.service.js"

const bookrouter=express.Router()



bookrouter.post("/books",async (req,res)=>{
const result=await insertdata(req.body)

return res.status(201).json({msg:"created",result})
})


bookrouter.post("/books/many",async (req,res)=>{
const result=await insermannytdata(req.body)

return res.status(201).json({msg:"created",result})
})

bookrouter.post("/books/update",async (req,res)=>{

const result=await updatetdata()
return res.status(201).json({msg:"updated",result})
})


bookrouter.get("/books/find",async (req,res)=>{

const result=await findbook(req.query)
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/findbetween",async (req,res)=>{
    
    const result=await findbookbetween()
    return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/findbooks",async (req,res)=>{

const result=await findmanybooks(req.query)
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/findwithskip",async (req,res)=>{

const result=await findwithskip()
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/findintegeryear",async (req,res)=>{

const result=await findintegeryear()
return res.status(200).json({msg:"done",result})

})


bookrouter.get("/books/findfield",async (req,res)=>{

const result=await findbyfield()
return res.status(200).json({msg:"done",result})

})

bookrouter.delete("/books/delete",async (req,res)=>{
    
    const result=await deletebooks(req.query)
    return res.status(200).json({msg:"done",result})
    
})

bookrouter.get("/books/aggregate1",async (req,res)=>{

const result=await firstaggregate()
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/aggregate2",async (req,res)=>{

const result=await secondaggregate()
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/aggregate3",async (req,res)=>{

const result=await thirdaggregate()
return res.status(200).json({msg:"done",result})

})

bookrouter.get("/books/aggregate4",async (req,res)=>{

const result=await forthaggregate()
return res.status(200).json({msg:"done",result})

})































export default bookrouter