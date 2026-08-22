import React, { useEffect, useState } from 'react'
import axios from 'axios';
export default function Suggestion() {
    const[profile, setprofile] = useState(null);
    const[suggestion, setsuggestion] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:3000/profile").
        then((res)=>res.json()).
        then((data)=>setprofile(data)).
        catch((err)=>console.log(err))

        fetch("http://localhost:3000/suggestions").
        then((res)=>res.json()).
        then((data)=>setsuggestion(data)).
        catch((err)=>console.log(err))
    },[])
    const addFollowers = (id, username)=>{
        axios.post('http://localhost:3000/Followers',
            {
            "id": id,
            "username": username
            }
        )
        .then(alert("clicked"))
        .catch(err=>console.log(err))
    }
  return (
    <div>
        <div className='suggestion w-75 m-3'>
        {profile ?
            <div className='d-flex'>
                <img className ="pro rounded-circle" src={profile.profile} alt="profile"  />
                <p><b>{profile.username}</b></p>
                <p className="ms-auto text-primary">switch</p>
            </div>:
       <p>Loading...</p> 
    }


    <div className='d-flex'>
        <p>Suggested for you</p>
        <p className='ms-auto'><b>see all</b></p>
       </div>

       {suggestion.length > 0 ? (
                <div>
                    {suggestion.map((suggestions)=>
                    <div className = "my-3"key = {suggestions.id}>
                        <div className='d-flex'>
                            <img className= "pro rounded-circle" src={suggestions.profile} alt="" />
                            <p><b>{suggestions.username}</b></p>
                            <a  className='ms-auto text-primary' onClick = {()=>{addFollowers(suggestions.id,suggestions.username)}}>Follow</a>
                            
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
            
    </div>
  )
}
