import {useState} from 'react';
import PostList from './components/PostList';
import MainHeader from './components/MainHeader';

function App() {
    const [modalInfo, setModalInfo] = useState(false);
    function hideModal() {
        setModalInfo(false);
    }
    function showModal() {
        setModalInfo(true);
    }
    return (
        <>
            <MainHeader onCreatePost={showModal} />
            <main>
                <PostList isPosting={modalInfo} onStopPosting={hideModal} />
            </main>
        </>
    );
}

export default App;
