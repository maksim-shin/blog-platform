import React, { useContext } from 'react'
import './Profile.css'
import Header from '../../components/header/Header'
import { AuthContext } from '../../context/AuthContext'
import avatar_icon from '../../assets/avatar_icon.png'
import { NavLink } from 'react-router-dom'
import Loader from '../../components/loader/Loader'
import Article from '../../components/article-card/ArticleCard'

const Profile = () => {

  const { user } = useContext(AuthContext)
if (!user) {
    return <Loader />
}
  return (
    <>
      <Header />
      <div className='profile-header'>
        <img className='avatar-image' src={user.image || avatar_icon} alt="user image" />
        <h1 className='user-name'>{user.username}</h1>

      </div>

      <main className="main-container">
    <div className="profile-tabs-wrapper">
        <nav className="profile-tabs">
            <NavLink className="nav-links" to="/profile">
                My Articles
            </NavLink>

            <NavLink className="nav-links" to="/profile/favorites">
                Favorited Articles
            </NavLink>
        </nav>
    </div>

    <div className='articles-container'>
        <Article user={user}/>

    </div>
</main>
    </>
  )
}

export default Profile