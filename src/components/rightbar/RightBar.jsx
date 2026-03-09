import React from 'react'
import './rightBar.scss'

const RightBar = () => {
    return (
        <div className='rightBar'>
            <div className="container">
                <div className="item">
                    <span>Suggestions</span>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <span>John Doe</span>
                        </div>
                        <div className="buttons">
                            <button>follow</button>
                            <button>dismiss</button>
                        </div>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <span>John Doe</span>
                        </div>
                        <div className="buttons">
                            <button>follow</button>
                            <button>dismiss</button>
                        </div>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <span>John Doe</span>
                        </div>
                        <div className="buttons">
                            <button>follow</button>
                            <button>dismiss</button>
                        </div>
                    </div>
                </div>
                <div className="item">
                    <span>Latest Acivities</span>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <p>
                                <span>John Doe </span>
                                changed their profile picture.
                            </p>
                        </div>
                        <span>1 min ago</span>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <p>
                                <span>John Doe </span>
                                changed their profile picture.
                            </p>
                        </div>
                        <span>1 min ago</span>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <p>
                                <span>John Doe </span>
                                changed their profile picture.
                            </p>
                        </div>
                        <span>1 min ago</span>
                    </div>
                </div>
                <div className="item">
                    <span>Online Friends</span>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <div className="online" />
                            <span>John Doe </span>
                        </div>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <div className="online" />
                            <span>John Doe </span>
                        </div>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <div className="online" />
                            <span>John Doe </span>
                        </div>
                    </div>
                    <div className="user">
                        <div className="userInfo">
                            <img src="https://images.pexels.com/photos/8972852/pexels-photo-8972852.jpeg" alt="" />
                            <div className="online" />
                            <span>John Doe </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightBar
