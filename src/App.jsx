
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import ArticlePage from './pages/ArticlePage/ArticlePage'
import SignUpPage from '../src/pages/SignUpPage/SignUpPage'
import SignInPage from '../src/pages/SignInPage/SignInPage'
import { AuthProvider } from './context/AuthContext'


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />
    },
    {
      path: "/articles",
      element: <HomePage />
    },
    {
      path: "/articles/:slug",
      element: <ArticlePage />
    },
    {
      path: "/sign-in",
      element: <SignInPage />
    },
    {
      path: "/sign-up",
      element: <SignUpPage />
    },

  ])
  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  )
}

export default App