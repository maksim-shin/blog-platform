import React from 'react'
import Header from '../../components/header/Header'
import { useState, useContext } from 'react'
import './SignUpPage.css'
import registerUser from '../../services/registerUser'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { useForm } from 'react-hook-form'




const SignUpPage = () => {

    const { register, 
        handleSubmit: handleFormSubmit, 
        formState: { errors },
        getValues 
    } = useForm()


    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setUser } = useContext(AuthContext)

    const handleRegister = async (data) => {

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

                    <div className='input-error-wrapper'>
                        <input type="text"
                            placeholder='Username'
                            aria-label='Enter username'
                            {...register('username', {
                                required: {
                                    value: true,
                                    message: 'Username is required'
                                },
                                minLength: {
                                    value: 3,
                                    message: 'Minimum 3 characters'
                                },
                                maxLength: {
                                    value: 20,
                                    message: 'Maximum 20 characters'
                                }
                            })}
                        />
                        {errors.username && (<p className='error_msg'>{errors.username.message}</p>)}
                    </div>


                    <div className='input-error-wrapper'>
                        <input type="email"
                            placeholder='Email address'
                            aria-label='Enter email address'
                            {...register('email',
                                {
                                    required: {
                                        value: true,
                                        message: 'Email is required'
                                    }
                                })}
                        />
                        {errors.email && (<p className='error_msg'>{errors.email.message}</p>)}
                    </div>
                    


                    <div className='input-error-wrapper'>
                        <input type="password"
                            placeholder='Password'
                            aria-label='Enter password'
                            {...register('password', {
                                required: {
                                    value: true,
                                    message: 'Password is required'
                                },
                                minLength: {
                                    value: 6,
                                    message: 'Minimum 6 characters'
                                },
                                maxLength: {
                                    value: 20,
                                    message: 'Maximum 20 characters'
                                }
                            })}
                        />
                        {errors.password && (<p className='error_msg'>{errors.password.message}</p>)}
                    </div>


                    <div className='input-error-wrapper'>
                        <input type="password"
                            placeholder='Repeat Password'
                            aria-label='Repeat password'
                            {...register('confirmPassword', {
                                required: {
                                    value: true,
                                    message: 'Field is required'
                                },
                                validate: (value) => {
                                    if (value !== getValues('password')) {
                                       return 'Passwords do not match';
                                    }
                                    return true;
                                }
                            })}
                        />
                        {errors.confirmPassword && <p className='error_msg'>{errors.confirmPassword.message}</p>}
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