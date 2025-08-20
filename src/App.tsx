import Sidebar from "./components/Sidebar"
import { createBrowserRouter,RouterProvider } from "react-router-dom"



function App() {

  const router = createBrowserRouter ([
    {
      path : "/",
      element: <div><Sidebar /></div>
    }
  ])
  return (
    <RouterProvider router = {router} /> 
  )
}

export default App
