import { useEffect, useRef, useState } from 'react';
import { deleteProduct } from '../api/productApi.js';

export default function DeleteProductDialog({ product, onClose, onDeleted }) {
  const ref = useRef(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function handleDelete() {
    setDeleting(true);
    setError('');
    try {
      await deleteProduct(product.id);
      onDeleted(product);
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  }

  function handleCancel(event) {
    event.preventDefault(); // React unmounts the dialog instead
    if (!deleting) onClose();
  }

  return (
    <dialog ref={ref} className="pm-dialog" aria-labelledby="pm-delete-title" onCancel={handleCancel}>
      <h2 id="pm-delete-title">Delete {product.name}?</h2>
      <p>Shoppers will no longer see it. You can’t undo this.</p>
      {error && <p className="pm-field-error" role="alert">{error}</p>}
      <div className="pm-actions">
        <button type="button" className="pm-button pm-button-danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? 'Deleting…' : 'Delete product'}
        </button>
        <button type="button" className="pm-button pm-button-quiet" onClick={onClose} disabled={deleting}>Keep product</button>
      </div>
    </dialog>
  );
}
