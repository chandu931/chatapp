import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { routing } from './routes/routing'

// Rakesh - develop
const App = () => {
  return (
    <>
     <RouterProvider router={routing}/>
    </>
  )
}

export default App