import React from 'react'
import './Tag.css'
const Tag = ({tag}) => {
    return (
        <li className='list_item'>
            {tag}
        </li>
    )
}

export default Tag