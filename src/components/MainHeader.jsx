import './MainHeader.css';
import {MdPostAdd, MdMessage} from 'react-icons/md';

export default function MainHeader({onCreatePost}) {
    return (
        <header className='header'>
            <h1 className='logo'>
                <MdMessage />
                React Poster
            </h1>
            <p>
                <button className='button' onClick={onCreatePost}>
                    <MdPostAdd size={18} />
                    New Post
                </button>
            </p>
        </header>
    );
}
