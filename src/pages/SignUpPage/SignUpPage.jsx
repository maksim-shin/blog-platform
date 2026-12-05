import React from 'react'
import Header from '../../components/header/Header'
import {useState} from 'react'
import './SignUpPage.css'

const SignUpPage = () => {

    const [username, setUsername] = useState('')

    const handleChange = (event) => {
        setUsername(event.target.value)
        console.log(event.target.value)
    }
    
    return (
        <>
            <Header />
            <div className='main-container'>
<form className='container'>
                <h1 className='title'>Sign Up</h1>

                <input type="text"
                    name='username'
                    value={username}
                    placeholder='Username'
                    aria-label='Enter username'
                    onChange={handleChange} />

                <input type="email"
                    name='email'
                    placeholder='Email address'
                    aria-label='Enter email address' />

                <input type="password" 
                    name='password'
                    placeholder='Password'
                    aria-label='Enter password'/>

                <input type="password"
                    name='confirmPassword'
                    placeholder='Repeat Password'
                    aria-label='Repeat password' />

                <button className='submit-btn' type='submit'>
                    Sign Up
                </button>
            </form>
            </div>
            
        </>
    )
}

export default SignUpPage