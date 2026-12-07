import React, { useState, useContext } from 'react'
import Header from '../../components/header/Header'
import './SignInPage.css'
import loginUser from '../../services/loginUser'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'



const SignInPage = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const {setUser} = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData({
      ...formData,
      [name]: value
  })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const userData = {
    user: {
      email: formData.email,
      password: formData.password
    }
  }
    const data = await loginUser(userData)
    console.log(data);
    localStorage.setItem('token', data.user.token)
    setUser(data.user)
    navigate('/')
  }
  
  
  return (
    <>
      <Header />
      <div className='main-container'>
        <form 
          className='container'
          onSubmit={handleSubmit}>
          <h1 className='title'>Sign In</h1>

          <input type="email"
            name='email'
            value={formData.email}
            placeholder='Email'
            aria-label='Enter email'
            onChange={handleChange}
          />

          <input type="password"
            name='password'
            value={formData.password}
            placeholder='Password'
            aria-label='Enter password'
            onChange={handleChange}
           />

          <button 
            className='submit-btn' 
            type='submit'
          >
            Sign In
          </button>
        </form>
      </div>
    </>
  )
}

export default SignInPage