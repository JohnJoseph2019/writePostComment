import {useLoaderData} from 'react-router-dom';
import './PostList.css';
import Post from './post';

export default function PostList() {
    const posts = useLoaderData();

    return (
        <>
            {posts.length > 0 && (
                <ul className='posts'>
                    {posts.map((post, index) => (
                        <Post
                            key={post.id}
                            id={post.id}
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
