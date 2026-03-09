import React, { useContext, useRef, useState } from 'react'
import './login.scss'
import { Link, Navigate } from 'react-router-dom'
import { AuthContext } from '../../context/authContext'
import logo from '../../assets/logo.png'

const Login = () => {

    const emailRef = useRef();
    const passwordRef = useRef();

    const [isLogined, setIsLoginned] = useState(false)
    const { login } = useContext(AuthContext);

    const handleLogin = (event) => {

        // event.preventDefault()
        const enteredEmail = emailRef.current.value
        const enteredPassword = passwordRef.current.value
        if (enteredEmail === 'naveen' && enteredPassword === 'naveen') {
            setIsLoginned(true)
            login();
        }
    };


    return (
        <div className='login'>
            <div className="card">
                <div className="left">
                    <div className="logo">
                        <h1>ConnectIn</h1>
                        <img src={logo} style={{ width: "200px", height: "200px", borderRadius: "10px" }} />
                    </div>
                    <p>
                        <span>Connect beyond limits, Share beyond words</span>
                        <span>Connect. Create. Contribute.</span>
                    </p>

                    <span>
                        Don't you have an acocunt?
                    </span>
                    <Link to='/register'>
                        <button>Register</button>
                    </Link>
                </div>
                <div className="right">
                    <h1>Login</h1>
                    <form action="">
                        <input type="text" placeholder='Username' required id='username' ref={emailRef} />
                        <input type="password" placeholder='Password' required id='password' ref={passwordRef} />
                        <button onClick={handleLogin}>Login</button>
                        {isLogined && <Navigate to="/" />}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login

