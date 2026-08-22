import React, { useEffect, useState } from 'react'

import axios from 'axios'

function Profile() {

    const [profile, setProfile] = useState(null)
    const [Followers , setFollowers] = useState([]);
    const[unfollowed, setUnfollowed]= useState([])

    useEffect(() => {

        axios.get('http://localhost:3000/profile')

            .then(data => {

                setProfile(data.data)

                console.log(data)

            })

        axios.get('http://localhost:3000/Followers')
        .then(data => {
            setFollowers(data.data)
        }
    )

    }, [unfollowed])

    function HandleChange(e){
        console.log(e)
        setProfile(prev=>({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }   
    const handledelete = async(id)=>{
        axios.delete(`http://localhost:3000/Followers/${id}`)
        .then(alert("unfollowed"))
        .then(setUnfollowed(!unfollowed))
        .catch(err=> console.log(err))
    }

    return (

        <div>

            {profile ? (

                <div className='m-3'>

                    <img className='profile rounded-circle ' src={profile.profile} />

                    <h5 >{profile.username}</h5>

                    <input type='text' value={profile.username} name='username' className='form-control my-4' onChange={HandleChange}/>
                    <input type='text' value={profile.profile} name='profile_pic' className='form-control my-4 ' onChange={HandleChange}/>
                    <button className='btn btn-primary'>update</button>

                </div>

            ) : (

                <div>

                    Loading...

                </div>

            )}
            {Followers.length > 0 ? (
    Followers.map(Follower => (
        <div className = 'm-4 d-flex' key={Follower.id}>
            {Follower.username}
        <button className='btn btn-danger ms-auto' onClick={()=>handledelete(Follower.id)}>unfollow</button>
        </div>
    ))
) : (
    <div>
        Loading...
    </div>
)}
            

    
            

            </div>

        )

    }

export default Profile