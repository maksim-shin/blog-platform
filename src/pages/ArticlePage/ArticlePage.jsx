import { useState, useEffect } from 'react'
import { useParams } from "react-router-dom";
import Header from '../../components/header/Header'
import './ArticlePage.css'
import user_logo from '../../assets/favorite.svg'
import { format } from 'date-fns';
import Tag from '../../components/tags/Tag'
import Loader from '../../components/loader/Loader'
import useArticle from '../../hooks/useArticle';



const ArticlePage = () => {

  const { slug } = useParams()

  const { data: item, isLoading, error } = useArticle(slug)

  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return <p>Loading error</p>
  }


  // useEffect(() => {
  //   const getArticle = async () => {
  //     setIsLoading(true)
  //     const response = await fetch(`https://realworld.habsida.net/api/articles/${slug}`)
  //     const data = await response.json()
  //     setItem(data.article)
  //     setIsLoading(false)
  //   }
  //   getArticle()

  // }, [slug])

console.log(item)
console.log(item?.tagList)
  return (
    <>
      <Header />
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
              return <Tag key={tag} tag={tag} />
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
    </>
  )
}

export default ArticlePage