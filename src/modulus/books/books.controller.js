import express from "express"
import { deletebooks, findbook, findbookbetween, findbyfield, findintegeryear, findmanybooks, findwithskip, firstaggregate, forthaggregate, insermannytdata, insertdata, secondaggregate, thirdaggregate, updatetdata } from "./books.service.js"

const bookrouter=express.Router()



bookrouter.post("/books",async (req,res)=>{
const result=await insertdata(req.body)

return res.status(201).json({msg:"created succesfuly",result})
})


bookrouter.post("/books/many",async (req,res)=>{
const result=await insermannytdata(req.body)

return res.status(201).json({msg:"created succesfuly",result})
})

bookrouter.post("/books/update",async (req,res)=>{

const result=await updatetdata()
return res.status(201).json({msg:"updated succesfuly",result})
})


bookrouter.get("/books/find",async (req,res)=>{

const result=await findbook(req.query)
return res.status(200).json({msg:" find done ya gmil",result})

})

bookrouter.get("/books/findbetween",async (req,res)=>{
    
    const result=await findbookbetween()
    return res.status(200).json({msg:" findbetween done ya gmil",result})

})

bookrouter.get("/books/findbooks",async (req,res)=>{

const result=await findmanybooks(req.query)
return res.status(200).json({msg:" findbooks done ya gmil",result})

})

bookrouter.get("/books/findwithskip",async (req,res)=>{

const result=await findwithskip()
return res.status(200).json({msg:" findwithskip done ya gmil",result})

})

bookrouter.get("/books/findintegeryear",async (req,res)=>{

const result=await findintegeryear()
return res.status(200).json({msg:" findintegeryear  done ya gmil",result})

})


bookrouter.get("/books/findfield",async (req,res)=>{

const result=await findbyfield()
return res.status(200).json({msg:" findfield done ya gmil",result})

})

bookrouter.delete("/books/delete",async (req,res)=>{
    
    const result=await deletebooks(req.query)
    return res.status(200).json({msg:" deleted done ya gmil",result})
    
})

bookrouter.get("/books/aggregate1",async (req,res)=>{

const result=await firstaggregate()
return res.status(200).json({msg:" aggregate1 done ya gmil",result})

})

bookrouter.get("/books/aggregate2",async (req,res)=>{

const result=await secondaggregate()
return res.status(200).json({msg:"aggregate2 done ya gmil",result})

})

bookrouter.get("/books/aggregate3",async (req,res)=>{

const result=await thirdaggregate()
return res.status(200).json({msg:"aggregate3 done ya gmil",result})

})

bookrouter.get("/books/aggregate4",async (req,res)=>{

const result=await forthaggregate()
return res.status(200).json({msg:" aggregate4 done ya gmil",result})

})































export default bookrouter