const express=require('express');
const multer=require("multer")
const postModel=require('./model/post.model')
const uploadFile=require("./services/storage.service")
const cors=require("cors")

const app=express()
app.use(cors());
app.use(express.json())
const upload=multer({storage:multer.memoryStorage()})




app.post("/create-post",upload.single("image"), async (req,res)=>{
    const result=await uploadFile(req.file.buffer);
    const post=await postModel.create({
        image:result.url,
        caption:req.body.caption
    })
    
   return res.status(201).json({
    message:"post successful",
    post
   })
})

app.get("/posts",async(req,res)=>{
const post=await postModel.find();

return res.status(200).json({
    message:"data extracted successfully",
    post
})
})


app.delete("/delete-post/:id",async(req,res)=>{
    const id=req.params.id;
    await postModel.findByIdAndDelete(id);
    return res.status(200).json({
        message:"post deleted successfully"
    })
})



 






module.exports=app;