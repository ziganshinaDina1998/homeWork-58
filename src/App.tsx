import {useState} from "react";
import Modal from "./shared/Modal/Modal.tsx";

function App() {

    const [showModal, setShowModal] = useState(false);
    const cancel = () => setShowModal(false);

    return (
        <div className="container mt-4">
            <div className="mb-4">
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    Open modal
                </button>
            </div>

            <Modal
                show={showModal}
                onClose={cancel}
                title="Some kinda modal title"
            >
                <p>This is modal content</p>
            </Modal>
        </div>
    )
}

export default App
