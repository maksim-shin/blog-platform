import React, { useState, useEffect} from 'react'
import './PopularTags.css'
import Tag from './Tag'
import { getPopularTags } from '../../services/popularTags'

const PopularTags = () => {

  const [tags, setTags] = useState([])

  useEffect(() => {
    getPopularTags()
    .then (tags => setTags(tags))
  }, [])
  
  return (
    <section className='tags_container'>
      <h3 className='tags_title'>Popular Tags</h3>
      <ul className='tags_list'>
        {tags.slice(0, 20).map(tag => 
          <Tag tag={tag} />
        )
        }
      </ul>
    </section>
  )
}

export default PopularTags