import React, { use, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useNavigate } from 'react-router';
function Viewstory() {
  const {id,tot} = useParams();
  const [story, setStory] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    fetch(`http://localhost:3000/story/${id}`)
    .then((res)=>res.json())
    .then((data)=>setStory(data))
    .catch((err)=>console.log(err))
  },[id])
  if(id>tot|| id<=0){
    navigate('/');
  }

  return (
    
    <div>{story?(
      <div className='d-flex justify-content-center align-items-center'> 
      <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
     <div className='vh-100'><img src = {story.storyImage} alt=''/>
     <Link to = {`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
     </div>
     </div>) : (
     <div>Loading...</div>
     )}
     </div>
    
  )
}

export default Viewstory