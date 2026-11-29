import React from 'react'
import './PopularTags.css'
import Tag from './Tag'

const PopularTags = () => {
  return (
    <section className='tags_container'>
        <h3 className='tags_title'>Popular Tags</h3>
        <ul className='tags_list'>
           <Tag />
        </ul>
    </section>
  )
}

export default PopularTags