import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import AllArticles from "../pages/AllArticles";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import PostArticle from "../pages/PostArticle";
import PrivateRoute from "./PrivateRoute";
import ArticleDetails from "../pages/ArticleDetails";
import MyArticles from "../pages/MyArticles";
import CategoryArticles from "../pages/CategoryArticles";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: (
                    <PrivateRoute>
                        <Home />,
                    </PrivateRoute>
                )
            },
            {
                path: "articles",
                element: <AllArticles />,
            },
        ],
    },

    {
        path: "/login",
        element: <Login />,
    },

    {
        path: "/register",
        element: <Register />,
    },

    {
        path: "*",
        element: <NotFound />,
    },

    {
        path: "/post-article",
        element: (

            <PrivateRoute>
                <PostArticle />
            </PrivateRoute>

        ),
    },

    {
        path: "articles/:id",
        element: <ArticleDetails />,
    },

    {
        path: "my-articles",
        element: (
            <PrivateRoute>
                <MyArticles />
            </PrivateRoute>
            
        ),
    },

    {
        path: "category/:category",
        element: <CategoryArticles
        />,
    },

]);

export default router;