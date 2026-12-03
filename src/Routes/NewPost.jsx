import {useState} from 'react';
import {Link} from 'react-router-dom';
import './NewPost.css';
import Modal from '../components/Modal';

export default function NewPost({onAddPost}) {
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');

    function onChangeBodyHandler(event) {
        // Handle body change here
        setBody(event.target.value);
        console.log(body);
    }
    function onChangeAuthorHandler(event) {
        // Handle author change here
        setAuthor(event.target.value);
        console.log(author);
    }
    function onSubmitHandler(event) {
        event.preventDefault();
        // Handle form submission here
        const postData = {body: body, author: author};
        console.log(postData);
        onAddPost(postData);
        onStopPosting();
    }

    return (
        <Modal>
            <form className='form' onSubmit={onSubmitHandler}>
                <p>
                    <label htmlFor='body'>Text</label>
                    <textarea
                        id='body'
                        required
                        rows={3}
                        onChange={onChangeBodyHandler}
                    />
                </p>
                <p>
                    <label htmlFor='name'>Your name</label>
                    <input
                        type='text'
                        id='name'
                        required
                        onChange={onChangeAuthorHandler}
                    />
                </p>
                <div className='actions'>
                    <Link to='/' type='button'>
                        Cancel
                    </Link>
                    <button type='submit'>Post</button>
                </div>
            </form>
        </Modal>
    );
}
