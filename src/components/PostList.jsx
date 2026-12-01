import './PostList.css';
import Post from './post';

export default function PostList() {
    return (
        <ul className='posts'>
            <Post author='Juan Delgado' body='React is awesome!' />
            <Post author='Michael Delgado' body='React is crazy!' />
        </ul>
    );
}
