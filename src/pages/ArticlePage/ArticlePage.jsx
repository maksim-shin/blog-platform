import { useState, useEffect } from 'react'
import { useParams } from "react-router-dom";
import Header from '../../components/header/Header'
import './ArticlePage.css'
import user_logo from '../../assets/favorite.svg'
import { format } from 'date-fns';
import Tag from '../../components/tags/Tag'
import Loader from '../../components/loader/Loader'



const ArticlePage = () => {

  const [item, setItem] = useState(null)
  const { slug } = useParams()
  console.log(slug);
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getArticle = async () => {
      setIsLoading(true)
      const response = await fetch(`https://realworld.habsida.net/api/articles/${slug}`)
      const data = await response.json()
      setItem(data.article)
      setIsLoading(false)
    }
    getArticle()
    
  }, [slug])


  return (
    <>
      <Header />
      
      {isLoading ? <Loader /> :
        <main className='article-container'>

        <div className='article-title'>
          <div className='article-title-content'>

            <h1>
              {item?.title}
            </h1>
            <div className='user_block'>
              <img className='user_logo' src={item?.author?.image ?? user_logo} alt="" />
              <div className='user_info'>
                <div className='user_name'>{item?.author?.username}</div>
                <div className='created_time'>{item?.createdAt && format(new Date(item.createdAt), 'dd MMMM yyyy')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className='article-content'>
          <div className='article-subtitle'>
            {item?.description}
          </div>

          <div className='article-tags'>
            {item.tagList.map((tag) => {
              return <Tag tag={tag} />
            })}
            
          </div>
        </div>

        <div className='article-author'>
          <div className='user_block'>
            <img className='user_logo' src={item?.author?.image ?? user_logo} alt="" />
            <div className='user_info'>
              <div className='user_name'>{item?.author?.username}</div>
              <div className='created_time'>{item?.createdAt && format(new Date(item.createdAt), 'dd MMMM yyyy')}</div>
            </div>
          </div>
          <button className='favorite-article-btn'>Favorite article</button>
        </div>

      </main>
      }
      

    </>
  )
}

export default ArticlePage