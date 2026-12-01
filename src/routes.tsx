import { createBrowserRouter } from "react-router-dom"

import Home from "./components/Pages/Home/Home"
import Blog from "./components/Pages/Blog/Blog"
import BlogDetails from "./components/Pages/BlogDetails/BlogDetails"
import About from "./components/Pages/About/About"
import LegalPage from "./components/Pages/Legal/LegalPage"
import Layout from "./components/MyComponents/Layout/Layout"
import NotFound from "./components/Pages/NotFound/NotFound"

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/blogdetails/:slug",
        element: <BlogDetails />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/privacy",
        element: <LegalPage type="privacy" />,
      },
      {
        path: "/terms",
        element: <LegalPage type="terms" />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
])

export default routes
