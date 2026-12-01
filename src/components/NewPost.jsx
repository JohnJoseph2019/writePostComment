import {useState} from 'react';
import './NewPost.css';

export default function NewPost({changeBodyHandler, changeAuthorHandler}) {
    return (
        <form className='form'>
            <p>
                <label htmlFor='body'>Text</label>
                <textarea
                    id='body'
                    required
                    rows={3}
                    onChange={changeBodyHandler}
                />
            </p>
            <p>
                <label htmlFor='name'>Your name</label>
                <input
                    type='text'
                    id='name'
                    required
                    onChange={changeAuthorHandler}
                />
            </p>
            <div className='actions'>
                <button type='button'>Cancel</button>
                <button type='submit'>Post</button>
            </div>
        </form>
    );
}
