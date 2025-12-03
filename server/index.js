import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt, { hash } from "bcrypt"
import UserModel from "./Models/UserModels.js";
import PostModel from "./Models/PostModul.js";


const app = express()
app.use(cors())
app.use(express.json())
const constr= "mongodb+srv://admin:admin@postitcluster.e1bldba.mongodb.net/postITDb?appName=PostITCluster";
mongoose.connect(constr) 


//express post method to handel http request and save posted message.. 
 app.post("/savePost", async(req,res)=>{
    try{
        const{postMsg, email}=req.body
        const post = new PostModel({postMsg,email })
        await post.save();
        res.send({ post: post, msg: "post is added successfully." });

    }
    catch(error){
        console.log(error)
        res.status(500).send({  msg: "An error occurred" });
    }
})


app.post("/registerUser", async(req,res)=>{
    try{
        const{name, email, password,}=req.body
        const hashPassword = await bcrypt.hashSync(password, 10);
        const user = new UserModel({name:name, email:email, password:hashPassword, })
        await user.save();
        res.send({ user: user, msg: "documents saved" });

    }
    catch(error){
        console.log(error)
        res.status(500).send({  msg: "An error occurred" });
    }
})
//express method to handle ..logout
app.post("/logout", async (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
});
//express method to handle http post request and authntication a user..
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });

    // User not found
    if (!user) {
      res.status(401).send({ msg: "Invalid email!" }); 
    } else {
      const passwordMatch = await bcrypt.compare(password, user.password);
      //password mismatch
      if (!passwordMatch) {
        res.status(401).send({ msg: "Incorrect password!" });
      } else {
        res.status(200).send({ user: user, msg: "Authentication is successfull" });
      }
    }
  } catch (error) {
    // Unexpected server errors!
    res.status(500).send({ msg: "An unexpected error occurred" });
  }
});
//express method to handle http post request to get all post... 
app.get("/getpost",async(req,res)=>{
  try{
    const posts = await PostModel.find().sort({ createdAt: -1});
    const count = await PostModel.countDocuments()
    res.send({posts:posts, count:count})
  }
  catch(error){
    res.status(500).send({msg:"unexpected error occurred"})
  }
})
app.listen(3001,()=>
{
    console.log("server connect with db")
})
//express method to handle http PUT requect to update a posted message
app.put("/likePost", async(req,res)=>{
  try{
    const {postID, userID} = req.body
    const postToUpdate = await PostModel.findOne({_id:postID})
          if (!postToUpdate) {
        return res.status(404).send({ msg: "Post not found." });
      }
    
    const userIndex = postToUpdate.likes.users.indexOf(userID);
    console.log(userIndex)
    if (userIndex === -1){
      // user not yet liked the post. increase count and insert userID into users array...
      const updatePost = await PostModel.findOneAndUpdate(
        {_id: postID},
        {
          $inc: {"likes.count": 1},
          $addToSet: {"likes.users": userID}
        },
        {new: true}
      )
      res.status(200).send({post:updatePost, msg:"post unliked"})
    }
    else{
      // user liked post alraedy. decrease count and remove userId frome uesrs array. 
     const updatePost = await PostModel.findOneAndUpdate(
        {_id: postID},
        {
          $inc: {"likes.count":-1},
          $pull: {"likes.users": userID}
        },
        {new: true}
      )
      res.status(200).send({post:updatePost, msg:"post liked"});
    }
  }
  catch(error){
   
    res.status(500).send({msg: "An Error occurred"});
  }
})
