import {useNavigate} from 'react-router-dom';
import './Modal.css';

export default function Modal({children}) {
    const navigate = useNavigate();
    function closeHandler() {
        // Implement the logic to close the modal here
        navigate('..');
    }
    return (
        <>
            <div className='backdrop' onClick={closeHandler} />
            <dialog className='modal' open>
                {children}
            </dialog>
        </>
    );
}
