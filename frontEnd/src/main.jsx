import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {RouterProvider, createBrowserRouter} from 'react-router-dom';
import './index.css';
import Posts, {loader as postsLoader} from './Routes/Posts.jsx';
import NewPost, {postAction} from './Routes/NewPost.jsx';
import PostDetails, {PostDetailsLoader} from './Routes/PostDetails.jsx';
import RootLayout from './Routes/RootLayout.jsx';
const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                path: '/',
                element: <Posts />,
                loader: postsLoader,
                children: [
                    {
                        path: '/create-post',
                        element: <NewPost />,
                        action: postAction,
                    },
                    {
                        path: '/:id',
                        element: <PostDetails />,
                        loader: PostDetailsLoader,
                    },
                ],
            },
            // {
            //     path: '/create-post',
            //     element: <NewPost />,
            // },
        ],
    },
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
);
