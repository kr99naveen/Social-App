import React from 'react'
import './register.scss'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

const Register = () => {
    return (
        <div className='register'>
            <div className="card">
                <div className="left">
                    <h1>Register</h1>
                    <form action="">
                        <input type="text" placeholder='Username' />
                        <input type="email" placeholder='Email' />
                        <input type="password" placeholder='Password' />
                        <input type="text" placeholder='Name' />
                        <button>Register</button>
                    </form>
                </div>
                <div className="right">
                    <div className="logo">
                        <h1>ConnectIn</h1>
                        <img src={logo} style={{ width: "200px", height: "200px", borderRadius: "10px" }} />
                    </div>
                    <p>
                        <span>Connect beyond limits, Share beyond words</span>
                        <span>Connect. Create. Contribute.</span>
                    </p>
                    <span>
                        Do you have an acocunt?
                    </span>
                    <Link to='/login'>
                        <button>Login</button>
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default Register
