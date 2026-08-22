import React, { useEffect, useState } from 'react'
function Post() {
 
    const[posts, setposts] = useState([]);
        useEffect(()=>{
            fetch("http://localhost:3000/posts").
            then((response)=>response.json()).
            then((data)=>setposts(data)).
            catch((err)=>console.log(err))},
        [])
      return (
        <div className="d-flex justify-content-center">
            {posts.length > 0 ? (
                <div>
                    {posts.map((post)=>
                    <div className = "my-3"key = {post.id}>
                        <div className='d-flex'>
                            <img className= "pro rounded-circle" src={post.profile} alt="" />
                            <h5>{ post.username}</h5>
                        </div>
                        <div>
                            <img className="post"src={post.postImage} alt="" />
                        </div>
                        <div>
                        <i className="bi bi-heart">  </i>
                        <i className="bi bi-chat-dots-fill">  </i>
                        <i className="bi bi-share">  </i>
                        </div>
                        <div>{post.likes} Likes</div>
                        <div>
                        <h5>{post.caption}</h5>
                        </div>
    
    
                    </div>
                    )}
                </div>
            ):(
                <div>
                    posts loading...
                </div>
            )}
        </div>
      )
}

export default Post