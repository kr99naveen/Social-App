import React from 'react'
import classes from './profile.scss'
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import XIcon from '@mui/icons-material/X';
import PlaceIcon from '@mui/icons-material/Place';
import LanguageIcon from '@mui/icons-material/Language';
import EmailIcon from '@mui/icons-material/Email';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Posts from '../../components/posts/Posts'


const Profile = () => {
    return (
        <div className='profile'>
            <div className="images">
                <img className='cover' src="https://images.pexels.com/photos/1006073/pexels-photo-1006073.jpeg" alt="" />
                <img className='profile' src="https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg" alt="" />
            </div>
            <div className="profileContainer">
                <div className="userInfo">
                    <div className="left">
                        <a href="https://facebook.com">
                            <FacebookIcon fontSize='large' />
                        </a>
                        <a href="https://instagram.com">
                            <InstagramIcon fontSize='large' />
                        </a>
                        <a href="https://x.com">
                            <XIcon fontSize='large' />
                        </a>
                        <a href="https://facebook.com">
                            <FacebookIcon fontSize='large' />
                        </a>
                        <a href="https://pinterest.com">
                            <PinterestIcon fontSize='large' />
                        </a>
                    </div>
                    <div className="center">
                        <span>Catherine suoz</span>
                        <div className="info">
                            <div className="item">
                                <PlaceIcon />
                                <span>USA</span>
                            </div>
                            <div className="item">
                                <LanguageIcon />
                                <span>English</span>
                            </div>
                        </div>
                        <button>Follow</button>
                    </div>
                    <div className="right">
                        <EmailIcon />
                        <MoreVertIcon />
                    </div>
                </div>
                <div className="profilePosts">
                    <Posts />
                </div>
            </div>
        </div>
    )
}

export default Profile
