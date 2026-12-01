import React from 'react'
import './Article.css'
import user_logo from '../../assets/favorite.svg'
import like_logo from '../../assets/like_icon.svg'
import { format } from 'date-fns'
import Tag from '../../components/tags/Tag'
import { Link } from "react-router-dom";

const Article = ({ item }) => {
    return (
        <div className='article_container'>
            <div className='article_header'>
                <div className='user_block'>
                    <img className='user_logo' src={user_logo} alt="" />
                    <div className='user_info'>
                        <div className='user_name'>{item.author.username}</div>
                        <div className='created_time'>{format(new Date(item.createdAt), 'dd MMMM yyyy')}</div>
                    </div>

                </div>
                <div className='likes_block'>
                    <img src={like_logo} alt="" />
                    <div className='article_likes'>{item.favoritesCount}</div>
                </div>
            </div>

            <main>
                <h1 className='article_title'>
                    <Link to={`/articles/${item.slug}`}>
                        {item.title}
                    </Link>
                </h1>
                <p className='article_subtitle'>{item.description}</p>
            </main>
            
            <ul className='tags_list'>
                {item.tagList.map((tag) =>
                    <Tag key={tag} tag={tag} />
                )}
            </ul>
        </div >
    )
}

export default Article  