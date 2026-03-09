import React from 'react'
import Post from '../post/Post'
import './posts.scss'

const Posts = () => {

    const posts = [
        {
            id: 1,
            name: "Catherine Suoz",
            img: "https://images.pexels.com/photos/6939172/pexels-photo-6939172.jpeg",
            userId: 1,
            profile: "https://images.pexels.com/photos/19018101/pexels-photo-19018101.jpeg",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem eligendi, repellat soluta quod atque esse dignissimos deserunt molestiae beatae modi cumque veritatis accusamus aut ab incidunt facere porro pariatur inventore?"
        },
        {
            id: 2,
            name: "Catherine Suoz",
            img: "https://images.pexels.com/photos/14663487/pexels-photo-14663487.jpeg",
            userId: 1,
            profile: "https://images.pexels.com/photos/19018101/pexels-photo-19018101.jpeg",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem eligendi, repellat soluta quod atque esse dignissimos deserunt molestiae beatae modi cumque veritatis accusamus aut ab incidunt facere porro pariatur inventore?"
        },
        {
            id: 3,
            name: "Catherine Suoz",
            img: "https://images.pexels.com/photos/4550985/pexels-photo-4550985.jpeg",
            userId: 1,
            profile: "https://images.pexels.com/photos/19018101/pexels-photo-19018101.jpeg",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem eligendi, repellat soluta quod atque esse dignissimos deserunt molestiae beatae modi cumque veritatis accusamus aut ab incidunt facere porro pariatur inventore?"
        },
        {
            id: 4,
            name: "Catherine Suoz",
            img: "https://images.pexels.com/photos/1677275/pexels-photo-1677275.jpeg",
            userId: 1,
            profile: "https://images.pexels.com/photos/19018101/pexels-photo-19018101.jpeg",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem eligendi, repellat soluta quod atque esse dignissimos deserunt molestiae beatae modi cumque veritatis accusamus aut ab incidunt facere porro pariatur inventore?"
        },
    ]
    return (
        <div className='posts'>
            {posts.map(post => (
                <Post post={post} key={post.id} />
            ))}
        </div>
    )
}

export default Posts
