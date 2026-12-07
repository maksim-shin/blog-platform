import React from 'react'
import Header from '../../components/header/Header'
import { useState, useContext } from 'react'
import './SignUpPage.css'
import registerUser from '../../services/registerUser'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { useForm } from 'react-hook-form'




const SignUpPage = () => {

    const { register, handleSubmit: handleFormSubmit, formState: { errors } } = useForm()


    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setUser } = useContext(AuthContext)

    const handleRegister = async (data) => {

        if (data.password !== data.confirmPassword) {
            setError("Passwords do not match")
            return;
        }
        setError('')
        const userData = {
            user: {
                username: data.username,
                email: data.email,
                password: data.password
            }
        }

        try {
            const data = await registerUser(userData)
            localStorage.setItem('token', data.user.token)
            setUser(data.user)
            navigate('/')

        } catch (error) {
            setError(error.message)
            console.log(error);
        }
    }

return (
    <>
        <Header />
        <div className='main-container'>
            <form
                className='container'
                onSubmit={handleFormSubmit(handleRegister)}>
                <h1 className='title'>Sign Up</h1>

                <input type="text"
                    {...register('username')}
                    placeholder='Username'
                    aria-label='Enter username'
                    required
                    minLength={3}
                    maxLength={20} />

                <input type="email"
                    {...register('email')}
                    placeholder='Email address'
                    aria-label='Enter email address'
                    required />

                <input type="password"
                    {...register('password')}
                    placeholder='Password'
                    aria-label='Enter password'
                    required
                    minLength={6}
                    maxLength={20} />

                <div className='input-error-wrapper'>
                    <input type="password"
                        {...register('confirmPassword')}
                        placeholder='Repeat Password'
                        aria-label='Repeat password'
                        required />

                    {error && <p className='error_msg'>{error}</p>}
                </div>


                <button className='submit-btn' type='submit'>
                    Sign Up
                </button>
            </form>
        </div>

    </>
)
}

export default SignUpPage