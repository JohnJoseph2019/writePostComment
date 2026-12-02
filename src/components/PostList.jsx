import {useState} from 'react';
import './PostList.css';
import Post from './post';
import NewPost from './NewPost';
import Modal from './Modal';

export default function PostList() {
    const [modalInfo, setModalInfo] = useState(true);
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');

    function closeAndOpenModal() {
        console.log('the modalInfo is:', modalInfo);
        if (modalInfo) {
            setModalInfo(false);
        } else {
            setModalInfo(true);
        }
    }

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
            {modalInfo ? (
                <Modal closeAndOpenModal={closeAndOpenModal}>
                    <NewPost
                        changeBodyHandler={changeBodyHandler}
                        changeAuthorHandler={changeAuthorHandler}
                    />
                </Modal>
            ) : (
                <button onClick={closeAndOpenModal}>Open Modal</button>
            )}

            <ul className='posts'>
                <Post author='Juan Delgado' body='React is awesome!' />
                <Post author='Michael Delgado' body='React is crazy!' />
                <Post author={author} body={body} />
            </ul>
        </>
    );
}
