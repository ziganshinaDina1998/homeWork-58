import type {MouseEventHandler, PropsWithChildren} from "react";

interface Props extends PropsWithChildren {
    type: 'primary' | 'success' | 'danger' | 'warning';
    onDismiss?: MouseEventHandler;
}

const Alert = ({type, onDismiss, children}: Props) => {
    let closeBtn = null;

    if (onDismiss) {
        closeBtn = (
            <button
                type="button"
                className="btn-close"
                onClick={onDismiss}
            />
        );
    }

    return (
        <div className={`alert alert-${type} d-flex justify-content-between align-items-center`}>
            <div>{children}</div>
            {closeBtn}
        </div>
    );
};

export default Alert;