import {useLoaderData} from 'react-router-dom';
import './PostList.css';
import Post from './post';

export default function PostList() {
    const posts = useLoaderData();

    function addPostHandler(postData) {
        fetch('http://localhost:8080/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
        });
        setPosts((existingPosts) => [postData, ...existingPosts]);
    }
    return (
        <>
            {posts.length > 0 && (
                <ul className='posts'>
                    {posts.map((post, index) => (
                        <Post
                            key={index}
                            author={post.author}
                            body={post.body}
                        />
                    ))}
                </ul>
            )}
            {posts.length === 0 && (
                <div
                    style={{
                        textAlign: 'center',
                        color: 'white',
                        marginTop: '20px',
                    }}>
                    <h2>There are no posts yet.</h2>

                    <p>Be the first to post something!</p>
                </div>
            )}
        </>
    );
}
