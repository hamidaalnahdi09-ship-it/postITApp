
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postData)=> {
    try{
      const {postID, userID} = postData
      const response = await axios.put("http://localhost:3001/likePost", {postID, userID}) // update data -> put request
      const post = response.data.post
      return post
    }
    catch (error){
       console.log(error)
    }
  }
)
export const getpost = createAsyncThunk(
  "posts/getPosts",
  async ()=> {
    try{
      const response = await axios.get("http://localhost:3001/getpost") // add data -> get request
      const posts = response.data.posts
      const count = response.data.count
      return {posts, count}
    }
    catch (error){
        console.log(error)
    }
  }
)

export const savePost = createAsyncThunk("posts/savePost" ,
  async(postData)=>{
    try{
      const {postMsg, email, } = postData
      const response = await axios.post("http://localhost:3001/savePost", 
        {postMsg,email})
      const post = response.data.post
      const msg = response.data.msg
      return {post, msg}
    }
    catch(error){
      console.log(error)
      const msg = error.response.data.msg
      return {msg}
    }
  }
)

export const PostSlice = createSlice({
  name: "posts", //name of the state
  initialState:{ 
    status: "idle",
    posts: [],
    loading: false,
    comments: [], // initial value of the state
    likes: [],
}, 
  reducers: {
    
  }, // for state only we use this.

  extraReducers:(builder)=>{
    builder
    //for save posts..
    .addCase(savePost.pending,(state)=>{
      state.status = "pending"
    })
    .addCase(savePost.fulfilled,(state,action)=>{
      state.status = "success"
      state.posts.unshift(action.payload.post) ///unshift... only in savepost 
    })
    .addCase(savePost.rejected,(state,action)=>{
      state.status="rejected"
      state.msg= action.payload.msg
    })
    
    //for get posts..
      .addCase(getpost.pending,(state)=>{
      state.status = "pending"
    })
    .addCase(getpost.fulfilled,(state,action)=>{
      state.status = "success"
      state.posts = action.payload.posts
    })
    .addCase(getpost.rejected,(state,action)=>{
      state.status="rejected"
      state.msg= action.payload.msg
    })

    //for put posts..
      .addCase(likePost.pending,(state)=>{
      state.status = "pending"
    })
    .addCase(likePost.fulfilled,(state,action)=>{
      state.status = "success"
      const updateIndex = state.posts.findIndex(post => post._id === action.payload._id)
      state.posts[updateIndex].likes = action.payload.likes
    })
    .addCase(likePost.rejected,(state)=>{
      state.status="rejected"
    })
  },
});


export default PostSlice.reducer;
