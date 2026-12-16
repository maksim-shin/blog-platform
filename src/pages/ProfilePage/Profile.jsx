import React, { useContext, useState } from 'react'
import './Profile.css'
import Header from '../../components/header/Header'
import { AuthContext } from '../../context/AuthContext'
import avatar_icon from '../../assets/avatar_icon.png'
import Loader from '../../components/loader/Loader'
import ArticleCard from '../../components/article-card/ArticleCard'
import useArticlesList from '../../hooks/useArticlesList'
import PopularTags from '../../components/tags/PopularTags'
import { useParams } from 'react-router-dom'
import useProfile from '../../hooks/useProfile'
import Pagination from '../../components/pagination/Pagination'
import like_icon from '../../assets/like_icon.svg'
import followProfile from '../../services/followProfile'





const Profile = () => {
  const { username } = useParams()
  const { user } = useContext(AuthContext)

  const [currentPage, setCurrentPage] = useState(1)
  const limit = 10
  const offset = (currentPage - 1) * limit
  const profileUsername = username || user?.username
  const { articles, isLoading, error: articleError, articlesCount } = useArticlesList(limit, offset, profileUsername)
  const pagesCount = Math.ceil(articlesCount / limit)

  const { articles: allArticles } = useArticlesList(1000, 0, profileUsername)
  const totalLikes = allArticles.reduce((total, article) => {
    total = total + article.favoritesCount
    console.log(total);

    return total
  }, 0)

  console.log(totalLikes);



  const { profile, setProfile, isLoading: isProfileLoading, error: profileError } = useProfile(profileUsername)


  if (isLoading || isProfileLoading) {
    return <Loader />
  }

  if (articleError) {
    return <p>Failed to load articles. Please try again.</p>
  }
  if (profileError) {
    return <p>Failed to load profile. Please try again.</p>
  }

  const handleFollow = async () => {
    console.log(user)
console.log(user?.token)
    const updatedProfile = await followProfile(
      profile.username,
      profile.following,
      user
    )
    setProfile(updatedProfile)
  }

  return (
    <>
      <Header />
      <div className='profile-header'>
        <img className='avatar-image' src={profile.image || avatar_icon} alt="user image" />
        <h1 className='user-name'>{profile.username}</h1>

        {profile.username !== user?.username && (
          <button
            className={`follow-btn ${profile.following ? 'inactive' : 'active'}`}
            onClick={handleFollow}
          >
            <img src={like_icon} alt="" />
            {profile.following === false ? "Follow" : "Unfollow"}
          </button>
        )}
        
      </div>

      <main className="main-container">
        <PopularTags />

        <div className='articles-container'>
          {articles.length > 0 ? articles.map((item) => {
            return <ArticleCard key={item.slug} article={item} />
          })
            : <h3 className='empty-article-msg'>
              <span className='highlight-text'>Your story starts here! </span>
              You haven't written any articles yet.
              <span className='highlight-text'> Create your first post</span> and share your ideas with the world.</h3>
          }
        </div>

        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pagesCount={pagesCount}
        />

      </main>
    </>
  )
}

export default Profile