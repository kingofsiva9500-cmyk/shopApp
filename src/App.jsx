import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Template from './components/Template'
import Card from './components/card'
import Wishlist from './components/Wishlist'
import './App.css'


const App = () => {
  
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Template/>,
      children:[
        {
            path:"/",
          element:<Card/>
        },
          {
      path:"/Wishlist",
      element:<Wishlist/>
     },
        {
             path:"/*",
             element:<Error/>
             }
      ]
    }
  ])
  return (
   <RouterProvider router={router}/>
  )
}

export default App