
import './ArticleCard.css'
import like_logo from '../../assets/like_icon.svg'
import Tag from '../tags/Tag'
import { Link } from "react-router-dom";
import UserInfo from '../user/UserInfo'

const Article = ({ article }) => {
    console.log('ArticleCard author:', article.author)
    return (
        <div className='article_container'>
            <div className='article_header'>
                <UserInfo
                    author={article.author}
                    createdAt={article.createdAt}
                /> 
                <div className='likes_block'>
                    <img src={like_logo} alt="" />
                    <div className='article_likes'>{article.favoritesCount}</div>
                </div>
            </div>

            <main>
                <h1 className='article_title'>
                    <Link to={`/articles/${article.slug}`}>
                        {article.title}
                    </Link>
                </h1>
                <p className='article_subtitle'>{article.description}</p>
            </main>

            <ul className='tags_list'>
                {article.tagList.map((tag) =>
                    <Tag key={tag} tag={tag} />
                )}
            </ul>
        </div >
    )
}

export default Article  