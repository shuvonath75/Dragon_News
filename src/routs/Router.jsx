import { createBrowserRouter, Navigate } from "react-router-dom";
import HomeLayout from "../layoyts/HomeLayout";
import CategoryNews from "../pages/CategoryNews";
import AuthLayout from "../layoyts/AuthLayout";

const router = createBrowserRouter([
     {
        path:"/",
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:"",
                element:<Navigate to={"/category/01"}></Navigate>
            },
            {
                path:"/category/:id",
                element: <CategoryNews></CategoryNews>,
                loader :({params})=>fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
            }
        ],
    },
    {
        path:"/news",
        element: <h1>News</h1>
    },
    {
        path:"/auth",
        element: <AuthLayout></AuthLayout>,
        children:[
            {
                path:"/auth/login",
                element: <h2>Log in</h2>
            },
            {
                path:"/auth/register",
                element: <h2>Register</h2>
            },
        ]
    },
    {
        path:"*",
        element: <h1>Error</h1>
    },
])

export default router;