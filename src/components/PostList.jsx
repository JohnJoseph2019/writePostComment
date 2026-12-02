import {useState, useEffect} from 'react';
import './PostList.css';
import Post from './post';
import NewPost from './NewPost';
import Modal from './Modal';

export default function PostList({isPosting, onStopPosting}) {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        async function fetchPosts() {
            setIsLoading(true);
            const response = await fetch('http://localhost:8080/posts');
            const data = await response.json();
            setPosts(data.posts);
            setIsLoading(false);
        }
        fetchPosts();
    }, []);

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
            {isPosting && (
                <Modal closeAndOpenModal={onStopPosting}>
                    <NewPost
                        onStopPosting={onStopPosting}
                        onAddPost={addPostHandler}
                    />
                </Modal>
            )}
            {!isLoading && posts.length > 0 && (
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
            {!isLoading && posts.length === 0 && (
                <div
                    style={{
                        textAlign: 'center',
                        color: 'white',
                        marginTop: '20px',
                    }}>
                    <h2>Ther are no posts yet.</h2>

                    <p>Be the first to post something!</p>
                </div>
            )}
            {isLoading && (
                <div
                    style={{
                        textAlign: 'center',
                        color: 'white',
                        marginTop: '20px',
                    }}>
                    <h2>Loading posts...</h2>
                </div>
            )}
        </>
    );
}
