
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage'
import ArticlePage from './pages/ArticlePage'



function App() {
  
  const router = createBrowserRouter([
    { path: "/",
      element: <HomePage />
    },
    {
      path: "/articles",
      element: <HomePage />
    },
    {
      path: "/articles/:slug",
      element: <ArticlePage />
    }
  ], {
    basename: '/blog-platform'
  })
  return (
    <>
    
    <RouterProvider router={router} />
    </>
  )
}

export default App