import React from 'react'
import Header from '../../components/header/Header'
import { useContext } from 'react'
import './SignUpPage.css'
import registerUser from '../../services/registerUser'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { useForm } from 'react-hook-form'




const SignUpPage = () => {

    const navigate = useNavigate();
    const { setUser } = useContext(AuthContext)

    const { register,
        handleSubmit: handleFormSubmit,
        formState: { errors },
        getValues,
        setError
    } = useForm()

    const handleRegister = async (data) => {

        const userData = {
            user: {
                username: data.username,
                email: data.email,
                password: data.password
            }
        }

        try {
            const responseData = await registerUser(userData)
            localStorage.setItem('user', JSON.stringify(responseData.user))
            setUser(responseData.user)
            navigate('/')

        } catch (error) {
            if (error?.errors?.body?.[0]?.includes('users.email')) {
                setError('email', {
                    type: 'server',
                    message: 'Email is already registered.'
                })
            }

            if (error?.errors?.body?.[0]?.includes('users.username')) {
                setError('username', {
                    type: 'server',
                    message: 'Username is already taken.'
                })
            }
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
                                    },
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Invalid email address'
                                    }
                                }
                            )}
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
                                    value: 40,
                                    message: 'Maximum 40 characters'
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

                    <div className='submit-container'>
                        <div>
                            <label className='agreement'>
                                <input type="checkbox"
                                    className='agreement-checkbox'
                                    {...register('agreement', {
                                        required: {
                                            value: true,
                                            message: 'You must accept the terms and conditions.'
                                        }
                                    })} />
                                I agree to the processing of my personal data.
                            </label>
                            {errors.agreement && <p className='error_msg'>{errors.agreement.message}</p>}
                        </div>

                        <button className='submit-btn' type='submit'>
                            Sign Up
                        </button>
                    </div>

                </form>
            </div>

        </>
    )
}

export default SignUpPage