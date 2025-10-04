import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import HomeLayout from '../layouts/HomeLayout';
import Error from '../layouts/Error';
import CatergoryNews from '../assets/Pages/CatergoryNews';

const Routes = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        children: [
            {
                path: "",
                element: <Navigate to={'/category/01'} replace></Navigate>
            },
            {
                path: "category/:id",
                element: <CatergoryNews />,
                loader: ({ params }) => fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
            },
        ]
    },
    {
        path: "*",
        element: <Error />

    },
]);

export default Routes;