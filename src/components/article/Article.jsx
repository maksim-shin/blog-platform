import React from 'react'
import './Article.css'
import like_logo from '../../assets/like_icon.svg'
import Tag from '../tags/Tag'
import { Link } from "react-router-dom";
import UserInfo from '../user/UserInfo'

const Article = ({ data }) => {
    return (
        <div className='article_container'>
             <div className='article_header'>
                <UserInfo data={data} />
                <div className='likes_block'>
                    <img src={like_logo} alt="" />
                    <div className='article_likes'>{data.favoritesCount}</div>
                </div>
            </div>

            <main>
                <h1 className='article_title'>
                    <Link to={`/articles/${data.slug}`}>
                        {data.title}
                    </Link>
                </h1>
                <p className='article_subtitle'>{data.description}</p>
            </main>
            
            <ul className='tags_list'>
                {data.tagList.map((tag) =>
                    <Tag key={tag} tag={tag} />
                )}
            </ul>
        </div >
    )
}

export default Article  