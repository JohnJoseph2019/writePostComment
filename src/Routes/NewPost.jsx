import {Link, Form, redirect} from 'react-router-dom';
import './NewPost.css';
import Modal from '../components/Modal';

export default function NewPost() {
    return (
        <Modal>
            <Form method='post' className='form'>
                <p>
                    <label htmlFor='body'>Text</label>
                    <textarea id='body' required rows={3} name='body' />
                </p>
                <p>
                    <label htmlFor='name'>Your name</label>
                    <input type='text' id='name' required name='author' />
                </p>
                <div className='actions'>
                    <Link to='/' type='button'>
                        Cancel
                    </Link>
                    <button type='submit'>Post</button>
                </div>
            </Form>
        </Modal>
    );
}

export async function postAction({request}) {
    const formdata = await request.formData();
    const postData = {
        body: formdata.get('body'),
        author: formdata.get('author'),
    };
    await fetch('http://localhost:8080/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
    });

    return redirect('/');
}
