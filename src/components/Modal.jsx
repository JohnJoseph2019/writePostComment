import './Modal.css';

export default function Modal({children, closeAndOpenModal}) {
    return (
        <>
            <div className='backdrop' onClick={closeAndOpenModal} />
            <dialog className='modal' open>
                {children}
            </dialog>
        </>
    );
}
