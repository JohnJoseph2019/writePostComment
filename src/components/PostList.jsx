import {useState} from 'react';
import './PostList.css';
import Post from './post';
import NewPost from './NewPost';
import Modal from './Modal';

export default function PostList({isPosting, onStopPosting}) {
    const [posts, setPosts] = useState([]);
    function addPostHandler(postData) {
        setPosts((existingPosts) => [postData, ...existingPosts]);
        //setPosts([postData, ..posts]);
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
                    <h2>Ther are no posts yet.</h2>

                    <p>Be the first to post something!</p>
                </div>
            )}
        </>
    );
}
