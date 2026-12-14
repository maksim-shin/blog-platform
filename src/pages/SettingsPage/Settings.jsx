import React, { useContext, useEffect } from 'react'
import './Settings.css'
import Header from '../../components/header/Header'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../../context/AuthContext'
import updateUserData from '../../services/putUserData'

const Settings = () => {
    const { user, setUser } = useContext(AuthContext)

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        reset
    } = useForm()

    useEffect(() => {
        if (user) {
            reset({
                username: user.username,
                email: user.email,
                bio: user.bio,
                image: user.image
            })
        }
    }, [user, reset])


    const handleUpdateProfile = async (data) => {
        const userData = {
            username: data.username,
            email: data.email,
            bio: data.bio,
            image: data.image
        }

        if (data.password) {
            userData.password = data.password
        }
        console.log(user.username)
        console.log(data.username)

        try {
            const updatedUser = await updateUserData(userData)
            setUser(updatedUser.user)
        } catch (error) {
            if (error?.errors?.body?.[0]?.includes('users.username')) {
                setError('username', {
                    type: 'server',
                    message: 'Username is already taken.'
                })
            }

            if (error?.errors?.body?.[0]?.includes('users.email')) {
                setError('email', {
                    type: 'server',
                    message: 'This email is already registered.'
                })
            }




        }

    }



    return (
        <>
            <Header user={user} />


            <div className='main-container'>
                <form
                    className='container'
                    onSubmit={handleSubmit(handleUpdateProfile)}>
                    <h1 className='title'>Your Settings</h1>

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

                    <div className='input-bio-wrapper'>
                        <textarea type="text"
                            placeholder='Input your bio'
                            aria-label='Input your bio'
                            {...register('bio')} />
                    </div>

                    <div className='input-error-wrapper'>
                        <input type="url"
                            placeholder='Avatar image (URL)'
                            aria-label='Avatar image'
                            {...register('image')} />
                    </div>


                    <div className='input-error-wrapper'>
                        <input type="password"
                            placeholder='Password'
                            aria-label='Enter password'
                            {...register('password', {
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

                        <button className='submit-btn' type='submit'>
                            Update Settings
                        </button>
                   

                </form>
            </div>
        </>
    )
}

export default Settings