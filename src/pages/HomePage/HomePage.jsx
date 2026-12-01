import { useState, useEffect } from 'react'
import Banner from '../../components/banner/Banner'
import Header from '../../components/header/Header'
import PopularTags from '../../components/tags/PopularTags'
import Article from '../../components/article/Article'
import Pagination from '../../components/pagination/Pagination'
import Loader from '../../components/loader/Loader'


const HomePage = () => {

    const [articles, setArticles] = useState([])
    
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    const [currentPage, setCurrentPage] = useState(1)
    const [articlesCount, setArticlesCount] = useState()
    const limit = 10
    const offset = (currentPage - 1) * limit
    const pagesCount = Math.ceil(articlesCount/limit)



    useEffect(() => {
        const articlesData = () => {
            setIsLoading(true)
            fetch(`https://realworld.habsida.net/api/articles?limit=10&offset=${offset}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Load error')
                    }
                    return response.json()
                })
                .then(data => {
                    setArticles(data.articles)
                    setArticlesCount(data.articlesCount)
                    setHasError(false)
                })
                .catch(error => setHasError(true))
                .finally(() => {
                    setIsLoading(false)
                })
        }
        articlesData()
    }, [currentPage])

    return (
        <>
            <Header />
            <Banner />
            <PopularTags />
            { isLoading ? <Loader /> :
                hasError ? <p>Unable to load articles. Please try again later.</p> :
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