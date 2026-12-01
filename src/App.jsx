
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import ArticlePage from './pages/ArticlePage/ArticlePage'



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
  ])
  return (
    <>
    
    <RouterProvider router={router} />
    </>
  )
}

export default App