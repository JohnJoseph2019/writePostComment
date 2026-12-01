import {useState} from 'react';
import './PostList.css';
import Post from './post';
import NewPost from './NewPost';

export default function PostList() {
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
            <NewPost
                changeBodyHandler={changeBodyHandler}
                changeAuthorHandler={changeAuthorHandler}
            />

            <ul className='posts'>
                <Post author='Juan Delgado' body='React is awesome!' />
                <Post author='Michael Delgado' body='React is crazy!' />
                <Post author={author} body={body} />
            </ul>
        </>
    );
}
