import { useState } from 'react'
import Banner from '../../components/banner/Banner'
import Header from '../../components/header/Header'
import PopularTags from '../../components/tags/PopularTags'
import Article from '../../components/article/Article'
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
                        return <Article key={item.slug} item={item} />
                    })}
            <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pagesCount={pagesCount} />
        </>

    )
}

export default HomePage