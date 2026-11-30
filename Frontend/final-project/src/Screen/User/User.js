import React, { useEffect, useState } from 'react'
import axios from 'axios';
const User = () => {
const[user,setUser]=useState([])
const fetchAllPostsofuser=()=>{
    axios.get(`https://jsonplaceholder.typicode.com/users`).then((Response)=>{
        console.log(Response.data);
        setUser(Response.data);
    }).catch((error)=>{
        console.log(error);
    })
}
useEffect(()=>{
        fetchAllPostsofuser();
    },[])
  return (
    <div><h1>User posts</h1>
    {user.map((singleUser)=>{
        return <div className='card shadow-lg p-5 m-3'>
        <h1>{singleUser.id}</h1>
        <h1>{singleUser.username}</h1>
        <body>{singleUser.email}</body>
        <p>{singleUser.address.city}</p>
        </div>
    })}
    </div>
  )
}

export default User