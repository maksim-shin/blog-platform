import React from 'react'
import './Loader.css'
import loading_icon from '../../assets/refresh.svg'


const Loader = () => {
  return (
    <div className='loading_container'>
        <img className='loading_icon' src={loading_icon} alt="" />
        <p>loading</p>
    </div>
  )
}

export default Loader