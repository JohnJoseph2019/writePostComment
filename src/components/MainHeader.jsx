import './MainHeader.css';
import {Link} from 'react-router-dom';
import {MdPostAdd, MdMessage} from 'react-icons/md';

export default function MainHeader({onCreatePost}) {
    return (
        <header className='header'>
            <h1 className='logo'>
                <MdMessage />
                React Poster
            </h1>
            <p>
                <Link to='/create-post' className='button'>
                    <MdPostAdd size={18} />
                    New Post
                </Link>
            </p>
        </header>
    );
}
