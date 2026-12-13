import React, { useContext } from 'react'
import Header from '../../components/header/Header'
import './SignInPage.css'
import loginUser from '../../services/loginUser'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { useForm } from 'react-hook-form'


const SignInPage = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm()


  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()



  const handleLogin = async (data) => {

    const userData = {
      user: {
        email: data.email,
        password: data.password
      }
    }

    try {
      const responseData = await loginUser(userData)
      localStorage.setItem('token', responseData.user.token)
      setUser(responseData.user)
      navigate('/')
    } catch (error) {

      setError('email', {
        type: 'server',
        message: 'Invalid email or password'
      })
    }

  }


  return (
    <>
      <Header />
      <div className='main-container'>
        <form
          className='container'
          onSubmit={handleSubmit(handleLogin)}>
          <h1 className='title'>Sign In</h1>

          <input type="email"
            {...register('email', {
              required: {
                value: true,
                message: 'Email is required'
              }
            })}
            placeholder='Email'
            aria-label='Enter email'
          />
          {errors.email && (
  <p className="error_msg">{errors.email.message}</p>
)}


          <input type="password"
            {...register('password', {
              required: {
                value: true,
                message: 'Password is required'
              }
            })}
            placeholder='Password'
            aria-label='Enter password'
          />

<div className='msg-container'>
{errors.email && (
            <p className='error_msg'>{errors.email.message}</p>
          )}
          <button
            className='submit-btn'
            type='submit'
          >
            Sign In
          </button>


</div>
          

        </form>
      </div>
    </>
  )
}

export default SignInPage