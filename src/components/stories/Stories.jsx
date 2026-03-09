import React, { useContext } from 'react'
import './stories.scss'
import { AuthContext } from '../../context/authContext'

const Stories = () => {

    const { currentUser } = useContext(AuthContext)

    const stories = [
        {
            id: 1,
            name: "John Doe",
            img: "https://images.pexels.com/photos/6939172/pexels-photo-6939172.jpeg"
        },
        {
            id: 2,
            name: "John Doe",
            img: "https://images.pexels.com/photos/14663487/pexels-photo-14663487.jpeg"
        },
        {
            id: 3,
            name: "John Doe",
            img: "https://images.pexels.com/photos/4550985/pexels-photo-4550985.jpeg"
        },
        {
            id: 4,
            name: "John Doe",
            img: "https://images.pexels.com/photos/1677275/pexels-photo-1677275.jpeg"
        },
    ]
    return (
        <div className='stories'>
            <div className="story">
                <img src={currentUser.profile} alt="" />
                <span>{currentUser.name}</span>
                <button>+</button>
            </div>
            {stories.map(story => (
                <div className="story" key={story.id}>
                    <img src={story.img} alt="" />
                    <span>{story.name}</span>
                </div>
            ))}
        </div>
    )
}

export default Stories
