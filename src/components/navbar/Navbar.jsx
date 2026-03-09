import React, { useContext } from 'react'
import './navbar.scss'
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import GridViewIcon from '@mui/icons-material/GridView';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import Logo from '../../assets/logo.png'



const Navbar = (props) => {

    console.log("navbar props :::::: ", props)
    const { currentUser } = useContext(AuthContext);
    return (
        <div className='navbar'>
            <div className="left">
                <div className="logo">
                    <Link to='/'>
                        <img src={Logo} alt="" />
                        <span>ConnectIn</span>
                    </Link>
                </div>
                <HomeIcon />
                <button onClick={props.toggleTheme}>
                    {!props.darkMode ? <DarkModeIcon /> : <LightModeIcon />}
                </button>

                <GridViewIcon />
                <div className="search">
                    <SearchIcon />
                    <input type="text" placeholder='Search' />
                </div>
            </div>
            <div className="right">
                <PersonIcon />
                <EmailIcon />
                <NotificationsIcon />
                <div className="user">
                    {/* <img src="https://images.pexels.com/photos/29070272/pexels-photo-29070272.jpeg" alt="" /> */}
                    <img src={currentUser.profile} alt="" />
                    <span>{currentUser.name}</span>
                </div>
            </div>
        </div>
    )
}

export default Navbar
