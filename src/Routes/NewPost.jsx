import {useState} from 'react';
import './NewPost.css';
import Modal from '../components/Modal';

export default function NewPost({onStopPosting, onAddPost}) {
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
                    <button type='button' onClick={onStopPosting}>
                        Cancel
                    </button>
                    <button type='submit'>Post</button>
                </div>
            </form>
        </Modal>
    );
}
