import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './layout/Root.jsx'
import Home from './pages/Home.jsx'

const router = createBrowserRouter([
    {
    path: "/",
    Component: Root, // Layout with Navbar + Footer
    children: [
      { index: true, Component: Home }, // Default home page
      // future pages can be added here
      // { path: "projects", Component: Projects },
      // { path: "about", Component: About },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
