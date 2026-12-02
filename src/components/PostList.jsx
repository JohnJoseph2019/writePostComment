import {useState} from 'react';
import './PostList.css';
import Post from './post';
import NewPost from './NewPost';
import Modal from './Modal';

export default function PostList({isPosting, onStopPosting}) {
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');

    function changeBodyHandler(event) {
        // Handle body change here
        setBody(event.target.value);
        console.log(body);
    }
    function changeAuthorHandler(event) {
        // Handle author change here
        setAuthor(event.target.value);
        console.log(author);
    }
    return (
        <>
            {isPosting && (
                <Modal closeAndOpenModal={onStopPosting}>
                    <NewPost
                        changeBodyHandler={changeBodyHandler}
                        changeAuthorHandler={changeAuthorHandler}
                    />
                </Modal>
            )}

            <ul className='posts'>
                <Post author='Juan Delgado' body='React is awesome!' />
                <Post author='Michael Delgado' body='React is crazy!' />
                <Post author={author} body={body} />
            </ul>
        </>
    );
}
