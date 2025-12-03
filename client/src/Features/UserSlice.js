
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const logout = createAsyncThunk("users/logout",async()=>{
  try{
    const response = await axios.post("http://localhost:3001/logout")
    const msg = response.data.msg
    console.log(msg)
  } catch(error){}
});

export const login = createAsyncThunk("users/login" ,
  async(userData,{rejectWithValue})=>{
    try{
      const {email, password} = userData
      const response = await axios.post("http://localhost:3001/login", {email,password})
      const user = response.data.user
      const msg = response.data.msg
      return {user, msg}
    }
    catch(error){
      console.log(error)
      const msg = error.response.data.msg
      return rejectWithValue({msg}); 
      
    }
  }
)

export const registerUser = createAsyncThunk("users/registerUser" ,
  async(userData)=>{
    try{
      const {name, email, password} = userData
      const response = await axios.post("http://localhost:3001/registerUser", {name, email,password})
      const user = response.data.user
      const msg = response.data.msg
      return {user, msg}
    }
    catch(error){
      console.log(error)
      const msg = error.response.data.msg
      return {msg}
    }
  }
)

export const userSlice = createSlice({
  name: "users", //name of the state
  initialState:{user:null, msg:null, status:null, isLogin:false}, // initial value of the state
  //reducers: {}, // for state only we use this.

  extraReducers:(builder)=>{
    builder
    //for register
    .addCase(registerUser.pending,(state)=>{state.status = "pending"})
    .addCase(registerUser.fulfilled,(state,action)=>{
      state.status = "success"
      state.user = action.payload.user
      state.msg = action.payload.msg
    })
    .addCase(registerUser.rejected,(state,action)=>{
      state.status="rejected"
      state.msg= action.payload.msg
    })

    //for login
    .addCase(login.pending,(state)=>{state.status = "pending"})
    .addCase(login.fulfilled,(state,action)=>{
      state.status = "success"
      state.isLogin= true;
      state.user = action.payload.user
      state.msg = action.payload.msg
    })
    .addCase(login.rejected,(state,action)=>{
      state.status="rejected"
      state.isLogin=  false;
      state.msg= action.payload.msg
    }) 
    
    //for Logout
    .addCase(logout.pending, (state) => {
        state.status ="loading"
      })
      .addCase(logout.fulfilled, (state) => {
        // Clear user data or perform additional cleanup if needed
        state.isLogin = false;
        state.status = "success";
        state.user = null;
        state.msg=null
      })
      .addCase(logout.rejected, (state) => {
        state.status="rejected"
      });

    
  }, // have 3 feilds ()
});

//export const { } = userSlice.actions; //export the function

export default userSlice.reducer;
