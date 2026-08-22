import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';

function Story() {
  const[stories, setstories] = useState([]);
  const navigate = useNavigate();
  let tot = 0;
  useEffect(()=>{
    fetch("http://localhost:3000/story").
    then((res)=>res.json()).
    then((data)=>setstories(data)).
    catch((err)=>console/log(err))
  },[])
  return (

    <div className=' story d-flex'>
      <div className='d-none'>
      {tot = stories.length}
      </div>
      {stories.length > 0 ? (
        stories.map((story)=>
          <div key = {story.id} className='mx-2' onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}>
            <div className='gradient-border'>
            <img src={story.profile} alt=""  className='story-dp rounded-circle'/>
            </div>
        <p>{story.username}</p>
        </div>
        
        )
      ):
      
      (
     <p>Loading...</p>
      )}
    </div>
  )
}

export default Story