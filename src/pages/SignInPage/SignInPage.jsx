import React from 'react'
import Header from '../../components/header/Header'
import './SignInPage.css'
const SignInPage = () => {
  return (
    <>
    <Header />
            <div className='main-container'>
<form className='container'>
                <h1 className='title'>Sign In</h1>

                <input type="text"
                    name='username'
                    
                    placeholder='Username'
                    aria-label='Enter username'
                     />

                <input type="password" 
                    name='password'
                    placeholder='Password'
                    aria-label='Enter password'/>

                <button className='submit-btn' type='submit'>
                    Sign In
                </button>
            </form>
            </div>
    </>
  )
}

export default SignInPage