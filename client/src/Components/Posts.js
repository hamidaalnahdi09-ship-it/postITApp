import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getpost, likePost } from "../Features/PostSlice";
import moment from "moment"
//import { FaThumbsUp } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Posts = () => {
  const {posts} =useSelector(state => state.posts)
  const {user, isLogin}=useSelector(state => state.users)
  const dispatch = useDispatch(); 
  const navigate = useNavigate();

function handelePost(id){
  const postData = {postID:id,userID:user._id}
  dispatch(likePost (postData))
  navigate("/")
} 
  
  useEffect(()=>{
    const fetchPost = ()=> {
      if(isLogin)
        dispatch(getpost())
  }
    fetchPost()
  }, [posts])
  return (
    <div className="postsContainer">
      <h1>Display Posts</h1>
      <table className="table table-info">
        <thead></thead>
          <tbody>
            {
              posts.map((p,i)=>(
                <tr key ={i}>
                  <td>{p.postMsg}</td>
                  <td>{p.email}</td>
                  <td>{moment(p.createdAt).fromNow()}</td>
                  <td><a href='#' onClick={()=>handelePost(p._id)}><FaHeart /></a></td>
                  <td>{p.likes.count}</td>
            </tr>
              ))
            }
          </tbody>
        
      </table>
    </div> 
  );
};

export default Posts;
