import { useState } from 'react'
import { Link } from "react-router-dom";
import './Header.css'

const Header = () => {
    const [isLogged, setIsLogged] = useState(false);


    return (
        <header className='header'>

            <div className='header_logo'>
                <Link  className='link' to="/">Realworld Blog</Link>
            </div>

            {!isLogged ?
                <nav className='guest_navigation'>
                    <Link to="/" className='link'>Home</Link>
                    <Link to="/home/login" className='link'>Sign In</Link>
                    <Link to="/home/register" className='link'>Sign Up</Link>
                </nav> :
                <nav className='user_navigation'>
                    <Link to="/" className='link'>Home</Link>
                    <Link to="/home/new_post" className='link'>New Post</Link>
                    <Link to="/home/settings" className='link'>Setting</Link>
                    <Link to="/home/profile" className='link'>Profile</Link>
                </nav>}
        </header>
    )
}

export default Header