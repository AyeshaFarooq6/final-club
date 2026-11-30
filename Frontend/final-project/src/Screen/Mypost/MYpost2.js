import axios from 'axios'
import React, { useEffect, useState } from 'react'

const MYPost2 = () => {
    const [posts,setPosts] = useState([]);

    const fetchAllPosts = () => {
        axios.get(`https://jsonplaceholder.typicode.com/posts`).then((response) => {
            console.log(response.data);
            setPosts(response.data);

         }).catch((error) => { 
            console.error(error);
         });
    }

    useEffect(() => {
        fetchAllPosts();
    }, [])
    return (
        <div>
            <h1>posts</h1>
            {posts.map((singlePost)=>{
                return <div className='card shadow-lg p-5 m-3'>
                    <h1>{singlePost.id}. {singlePost.title}</h1>
                    <p>{singlePost.body}</p>
                </div>
            })}
        </div>
    )
}

export default MYPost2
