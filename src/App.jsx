import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { routing } from './routes/routing'

// Rakesh is irritating me
const App = () => {
  return (
    <>
     <RouterProvider router={routing}/>
    </>
  )
}

export default App