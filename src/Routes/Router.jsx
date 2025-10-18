import { createBrowserRouter } from "react-router"
import HomeLayout from "../Layouts/HomeLayout"
import Home from "../Pages/Home"
import CategoryNews from "../Pages/CategoryNews"
import Loading from "../Pages/Loading"

const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout/>,
        errorElement: <h2>Error</h2>,
        children:[
            {
                index: true,
                Component: Home,
            },
            {
                path: '/category/:id',
                Component: CategoryNews,
                loader: ()=> fetch('/news.json')
            },
            {

            }
        ]
    },
    {
        path: '/auth',
        element: <h1>Auth Layout</h1>
    },
    {
        path: '/news',
        element:<h1>News Layout</h1>
    },
    {
        path:'/*',
        element: <h1>Error</h1>
    }
])

export default router