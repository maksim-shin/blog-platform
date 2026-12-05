
import { useParams } from "react-router-dom";
import Header from '../../components/header/Header'
import './ArticlePage.css'
import Tag from '../../components/tags/Tag'
import Loader from '../../components/loader/Loader'
import useArticle from '../../hooks/useArticle';
import UserInfo from '../../components/user/UserInfo'
import ReactMarkdown from 'react-markdown'



const ArticlePage = () => {

  const { slug } = useParams()

  const { article, isLoading, error } = useArticle(slug)

  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return <p>Loading error</p>
  }
  console.log('ArticlePage author:', article.author)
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
          <button className='favorite-article-btn'>Favorite article</button>
        </div>
      </main >
    </>
  )
}

export default ArticlePage