
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import ArticlePage from './pages/ArticlePage/ArticlePage'
import SignUpPage from '../src/pages/SignUpPage/SignUpPage'
import SignInPage from '../src/pages/SignInPage/SignInPage'
import Settings from '../src/pages/SettingsPage/Settings'
import Profile from '../src/pages/ProfilePage/Profile'
import WriteArticle from './pages/WriteArticlePage/WriteArticle'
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
    {
      path: "/settings",
      element: <Settings />
    },
    {
      path: "/profile",
      element: <Profile />
    },
    {
      path: "/profile/:username",
      element: <Profile />
    },
    {
      path: "/new-article",
      element: <WriteArticle />
    },
    {
      path: "/articles/:slug/edit",
      element:  <WriteArticle />
    }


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