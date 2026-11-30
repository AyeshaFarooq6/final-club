import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Mypost = () => {
    const[post,setPost]=useState([])
    const FetchAllPosts=()=>{
        axios.get(`https://jsonplaceholder.typicode.com/posts`).
        then((response)=>{
            console.log(response.data);
            setPost(response.data);
        })
        .catch((error)=>{
            console.error(error);
        })
    }
    useEffect(()=>{
        FetchAllPosts();
    },[]);
  return (
    <div><h1>My post</h1>
    {post.map((singlepost)=>{
        return <div className='card shadow-lg p-5 m-3'>
        <h1>{singlepost.id}</h1> <h1>{singlepost.title}</h1>
        <p>{singlepost.body}</p>
        </div>
    })}
    </div>
  )
};

export default Mypost