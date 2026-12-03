import {Outlet} from 'react-router-dom';
import PostList from '../components/PostList';

function Posts() {
    return (
        <>
            <Outlet />
            <main>
                <PostList />
            </main>
        </>
    );
}

export default Posts;

export async function loader() {
    // Implement the loader logic here

    const response = await fetch('http://localhost:8080/posts');
    const data = await response.json();
    return data.posts;
}
