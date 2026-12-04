import {Link} from 'react-router-dom';
import './Post.css';
export default function Post({id, author, body}) {
    return (
        <li className='post'>
            <Link to={`/${id}`}>
                <p className='author'>{author}</p>
                <p className='text'>{body}</p>
            </Link>
        </li>
    );
}
