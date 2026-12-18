import React from 'react'
import './PopularTags.css'
import Tag from './Tag'
import Loader from '../loader/Loader'
import useFetch from '../../hooks/useFetch'

const PopularTags = () => {

  const {data, isLoading, error} = useFetch()
   if (isLoading) {
    return <Loader />
   }else if (error) { 
    return <p>Loading error</p>
   }
  return (
    <section className='popular-tags-container'>
      <h3 className='tags_title'>Popular Tags</h3>
      <ul className='tags_list'>
        {data.slice(0, 20).map(tag => <Tag key={tag} tag={tag} />
        )}
      </ul>
    </section>
  )
}

export default PopularTags