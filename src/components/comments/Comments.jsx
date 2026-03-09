import React, { useContext } from 'react'
import './comments.scss'
import { AuthContext } from '../../context/authContext'

const Comments = () => {

    const { currentUser } = useContext(AuthContext)

    const comments = [
        {
            profile: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg",
            name: "Ada spark",
            desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit."
        },
        {
            profile: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg",
            name: "Ada spark",
            desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit."
        },
        {
            profile: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg",
            name: "Ada spark",
            desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit."
        },
        {
            profile: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg",
            name: "Ada spark",
            desc: "Lorem ipsum dolor sit amet consectetur, adipisicing elit."
        },
    ]
    return (
        <div className='comments'>
            <div className="write">
                <img src={currentUser.profile} alt="" />
                <input type="text" placeholder='write a comment' />
                <button>Send</button>
            </div>

            {comments.map((comment) => (
                <div className="comment">
                    <img src={comment.profile} alt="" />
                    <div className="info">
                        <span>{comment.name}</span>
                        <p>{comment.desc}</p>
                    </div>
                    <span className='date'>1 hour</span>
                </div>
            ))}
            Comments
        </div>
    )
}

export default Comments
