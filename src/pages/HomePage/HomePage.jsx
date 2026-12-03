import { useState } from 'react'
import Banner from '../../components/banner/Banner'
import Header from '../../components/header/Header'
import PopularTags from '../../components/tags/PopularTags'
import ArticleCard from '../../components/article-card/ArticleCard'
import Pagination from '../../components/pagination/Pagination'
import Loader from '../../components/loader/Loader'
import useArticlesList from '../../hooks/useArticlesList'


const HomePage = () => {

    const [currentPage, setCurrentPage] = useState(1)

    const limit = 10
    const offset = (currentPage - 1) * limit

    const { articles, isLoading, error, articlesCount } = useArticlesList(limit, offset)
    const pagesCount = Math.ceil(articlesCount / limit)

    return (
        <>
            <Header />
            <Banner />
            <PopularTags />
            {isLoading ? <Loader /> :
                error ? <p>Unable to load articles. Please try again later.</p> :
                    articles.map((item) => {
                        return <ArticleCard key={item.slug} article={item} />
                    })}
            <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pagesCount={pagesCount} />
        </>

    )
}

export default HomePage