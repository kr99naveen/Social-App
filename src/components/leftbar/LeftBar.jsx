import React, { useContext } from 'react'
import './leftBar.scss'
import Diversity1Icon from '@mui/icons-material/Diversity1';
import friends from './../../assets/friends.png'
import group from './../../assets/group.png'
import marketplace from './../../assets/marketplace.png'
import memories from './../../assets/memories.png'
import watch from './../../assets/watch.png'
import events from './../../assets/events.png'
import gaming from './../../assets/gaming.png'
import gallery from './../../assets/gallery.png'
import videos from './../../assets/videos.png'
import messages from './../../assets/messages.png'
import fundraise from './../../assets/fundraise.png'
import tutorials from './../../assets/tutorials.png'
import courses from './../../assets/courses.png'
import { AuthContext } from '../../context/authContext';

const LeftBar = () => {
    const { currentUser } = useContext(AuthContext);
    return (
        <div className='leftBar'>
            <div className="container">
                <div className="menu">
                    <div className="user">
                        <img src={currentUser.profile} alt="" />
                        <span>{currentUser.name}</span>
                    </div>
                    <div className="item">
                        <img src={friends} alt="" />
                        <span>Friends</span>
                    </div>
                    <div className="item">
                        <img src={group} alt="" />
                        <span>Groups</span>
                    </div>
                    <div className="item">
                        <img src={marketplace} alt="" />
                        <span>Marketplace</span>
                    </div>
                    <div className="item">
                        <img src={watch} alt="" />
                        <span>Watch</span>
                    </div>
                    <div className="item">
                        <img src={memories} alt="" />
                        <span>Memories</span>
                    </div>
                </div>
                <hr />
                <div className="menu">
                    <span>Your Shortcuts</span>
                    <div className="item">
                        <img src={events} alt="" />
                        <span>Events</span>
                    </div><div className="item">
                        <img src={gaming} alt="" />
                        <span>Gaming</span>
                    </div><div className="item">
                        <img src={gallery} alt="" />
                        <span>Gallery</span>
                    </div>
                    <div className="item">
                        <img src={videos} alt="" />
                        <span>Videos</span>
                    </div>
                    <div className="item">
                        <img src={messages} alt="" />
                        <span>Messages</span>
                    </div>
                </div>
                <hr />
                <div className="menu">
                    <span>Others</span>
                    <div className="item">
                        <img src={fundraise} alt="" />
                        <span>Fundraiser</span>
                    </div>
                    <div className="item">
                        <img src={tutorials} alt="" />
                        <span>Tutorials</span>
                    </div>
                    <div className="item">
                        <img src={courses} alt="" />
                        <span>Courses</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LeftBar
