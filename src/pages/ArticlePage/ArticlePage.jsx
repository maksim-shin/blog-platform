import React, { useContext, useState } from 'react'
import { Link, useParams } from "react-router-dom";
import Header from '../../components/header/Header'
import './ArticlePage.css'
import Tag from '../../components/tags/Tag'
import Loader from '../../components/loader/Loader'
import useArticle from '../../hooks/useArticle';
import UserInfo from '../../components/user/UserInfo'
import ReactMarkdown from 'react-markdown'
import { AuthContext } from '../../context/AuthContext';
import deleteArticle from '../../services/deleteArticle';
import { useNavigate } from 'react-router-dom';




const ArticlePage = () => {

  const { slug } = useParams()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const { article, isLoading, error } = useArticle(slug)
  const [isModalOpen, setIsModalOpen] = useState(false)



  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return <p>Loading error</p>
  }
  const isAuthor = user?.username === article.author.username

  const handleDelete = async () => {
    try {
      await deleteArticle(slug, user.token)
      navigate('/')
    } catch (error) {
      console.log(error);

    }
  }
  return (
    <>
      <Header />
      <main className='article-container'>

        <div className='article-title'>
          <div className='article-title-content'>

            <h1>
              {article.title}
            </h1>
            <UserInfo
              className='user_icon-border'
              author={article.author}
              createdAt={article.createdAt} />
          </div>
        </div>

        <div className='article-content'>
          <div className='article-subtitle'>
            <ReactMarkdown>
              {article.body}
            </ReactMarkdown>

          </div>

          <div className='article-tags'>
            {article.tagList.map((tag) => {
              return <Tag key={tag} tag={tag} />
            })}

          </div>
        </div>

        <div className='article-author'>
          <UserInfo author={article.author}
            createdAt={article.createdAt} />
          {!isAuthor && (<button className='favorite-article-btn'>Favorite article</button>)}
          {isAuthor && (<div className='author_page-container-btn'>
            <Link to={`/articles/${slug}/edit`}
              className='article_page-edit-btn'>Edit</Link>

            <button
              onClick={() => { setIsModalOpen(true) }}
              className='article_page-delete-btn'>Delete</button>
          </div>)}

          {isModalOpen && (
            <div className="modal-overlay">
              <div className="modal-container">
                <p>Are you sure you want to delete this article?</p>

                <button className='modal-cancel-btn' onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>

                <button className='modal-delete-btn' onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          )}

        </div>
      </main >
    </>
  )
}

export default ArticlePage