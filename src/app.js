const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./modules/post.models");

const app = express()
app.use(express.json());

const upload = multer({storage:multer.memoryStorage()})  // 

app.post('/create-post',upload.single("image"),async (req , res) =>{
    
    console.log(req.file);

    const result = await uploadFile(req.file.buffer)
    console.log(result);                                                    
                                                      // we upload the image inside the imagekit
    const post = await postModel.create({   
        image:result.url,
        caption:req.body.caption                      // we will save url and caption inside the db
    })
      return res.status(201).json({                       // 201 because we are creating new resoruce
        message:"post craeted successfully",    // the post we will get finally saveed it will be get saved in db
        post
      })   
})

app.get("/posts",async(req,res)=>{
    const posts = await postModel.find()

    return res.status(200).json({
        message:"posts fetched successfully",
        posts
    })
})
module.exports=app;



