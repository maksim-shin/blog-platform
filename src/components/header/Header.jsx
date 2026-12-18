import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from "react-router-dom";
import './Header.css'
import new_post from '../../assets/write_post.svg'
import settings from '../../assets/settings.svg'
import profile from '../../assets/profile.svg'
import logout from '../../assets/logout.svg'

const Header = () => {

    const { user, setUser, isLoading } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('user')
        setUser(null)
        navigate('/')
    }

    if (isLoading) {
        return null;
    }

    return (
        <header className='header'>

            <div className='header_logo'>
                <Link className='link-title' to="/">Realworld Blog</Link>
            </div>

            {!user ?
                <nav className='guest_navigation'>
                    <Link to="/" className='nav-link'>Home</Link>
                    <Link to="/sign-in" className='nav-link'>Sign In</Link>
                    <Link to="/sign-up" className='nav-link'>Sign Up</Link>
                </nav> :
                <nav className='user_navigation'>
                    <Link to="/" className='nav-link'>Home</Link>

                    <Link to="/new-article" className='nav-link'>
                        <img className='new_post_icon' src={new_post} alt="" />
                        New Post
                    </Link>

                    <Link to="/settings" className='nav-link'>
                        <img className='settings_icon' src={settings} alt="" />
                        Setting
                    </Link>

                    <Link to="/profile" className='nav-link'>
                        <img className='profile_icon' src={user.image || profile} alt="" />
                        {user.username}
                    </Link>

                    <button className='logout-btn' onClick={handleLogout} >
                        <img
                            className='logout_icon'
                            src={logout} alt=""
                        />
                        Log Out
                    </button>
                </nav>}
        </header>
    )
}

export default Header