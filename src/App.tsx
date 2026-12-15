import {useState} from "react";
import Modal from "./shared/Modal/Modal.tsx";
import Alert from "./shared/Alert/Alert.tsx";

function App() {

    const [showModal, setShowModal] = useState(false);
    const [showAlert, setShowAlert] = useState(true);

    const cancel = () => setShowModal(false);
    const closeAlert = () => setShowAlert(false);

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

            <div>
                {showAlert && (
                    <Alert
                        type="warning"
                        onDismiss={closeAlert}
                    >
                        This is a warning type alert
                    </Alert>
                )}

                <Alert type="success">
                    This is a success type alert
                </Alert>
            </div>
        </div>
    )
}

export default App
