import { useEffect, useRef, useState } from "react";
import "./DeletePicnicModal.scss";
import { deletePicnic, PicnicStorageError } from "@/services/picnicStorage";

function DeletePicnicModal({ picnic, onClose, onDeleted }) {
  const dialogRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (picnic != null && dialog != null && !dialog.open) {
      dialog.showModal();
    } else if (picnic == null && dialog?.open) {
      dialog.close();
    }
  }, [picnic]);

  function closeModal() {
    setError("");
    onClose();
  }

  function confirmDelete() {
    if (picnic == null) {
      return;
    }

    setError("");

    try {
      deletePicnic(picnic.id);
    } catch (deleteError) {
      if (!(deleteError instanceof PicnicStorageError)) {
        throw deleteError;
      }

      setError(deleteError.message);
      return;
    }

    onDeleted(picnic);
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="delete-confirmation-modal"
      aria-labelledby="delete-confirmation-title"
      onCancel={closeModal}
    >
      <p className="delete-confirmation-title">
        Are you sure you want to delete{" "}
        <span className="bolded-text">{picnic?.title}</span>?
      </p>
      {error && (
        <p className="delete-confirmation-error" role="alert">
          {error}
        </p>
      )}
      <div className="delete-confirmation-actions">
        <button
          type="button"
          className="round-button cancel-button"
          onClick={closeModal}
        >
          Cancel
        </button>
        <button type="button" className="round-button" onClick={confirmDelete}>
          Yes, proceed
        </button>
      </div>
    </dialog>
  );
}

export default DeletePicnicModal;
