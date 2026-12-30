import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SHORT_DESCRIPTION_MAX, toPayload, validateProduct } from '../utils/validateProduct.js';
import ProductImage from './ProductImage.jsx';

function Field({ id, label, error, hint, children }) {
  return (
    <div className="pm-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <p className="pm-hint">{hint}</p>}
      {error && <p className="pm-field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export default function ProductForm({ initialValues, categories, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const formRef = useRef(null);

  function setField(name, value) {
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field shows an error, update that error as the admin types.
    if (errors[name]) setErrors({ ...errors, [name]: validateProduct(next)[name] });
  }

  const setImage = (index, url) =>
    setField('images', values.images.map((old, i) => (i === index ? url : old)));

  function showErrors(next) {
    setErrors(next);
    // Wait for React to mark the invalid inputs, then move to the first one.
    setTimeout(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');
    const found = validateProduct(values);
    if (Object.keys(found).length) return showErrors(found);

    setSaving(true);
    try {
      await onSubmit(toPayload(values));
    } catch (error) {
      setFormError(error.message);
      showErrors(error.fieldErrors ?? {});
      setSaving(false);
    }
  }

  const inputProps = (name) => ({
    id: `product-${name}`,
    value: values[name],
    onChange: (e) => setField(name, e.target.value),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `product-${name}-error` : undefined,
  });

  return (
    <form className="pm-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      {formError && <p className="pm-notice pm-notice-error" role="alert">{formError}</p>}

      <Field id="product-name" label="Name" error={errors.name}>
        <input type="text" {...inputProps('name')} />
      </Field>

      <Field id="product-categoryId" label="Category" error={errors.categoryId}>
        <select {...inputProps('categoryId')}>
          <option value="">Choose a category</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </Field>

      <div className="pm-field-pair">
        <Field id="product-price" label="Price" error={errors.price}>
          <input type="text" inputMode="decimal" {...inputProps('price')} />
        </Field>
        <Field id="product-stock" label="Number in stock" error={errors.stock}>
          <input type="text" inputMode="numeric" {...inputProps('stock')} />
        </Field>
      </div>

      <Field
        id="product-shortDescription"
        label="Short description"
        error={errors.shortDescription}
        hint={`Shown on product cards. ${values.shortDescription.length} of ${SHORT_DESCRIPTION_MAX} characters.`}
      >
        <input type="text" {...inputProps('shortDescription')} />
      </Field>

      <Field id="product-description" label="Full description" error={errors.description} hint="Shown on the product page.">
        <textarea rows="6" {...inputProps('description')} />
      </Field>

      <fieldset className="pm-field">
        <legend>Images</legend>
        <p className="pm-hint">Paste image addresses. The first one is used on product cards.</p>
        {values.images.map((url, index) => (
          <div className="pm-image-row" key={index}>
            <div className="pm-thumb"><ProductImage src={url.trim()} alt="" /></div>
            <input
              type="text"
              inputMode="url"
              aria-label={`Image ${index + 1} address`}
              placeholder="https://"
              value={url}
              onChange={(e) => setImage(index, e.target.value)}
              aria-invalid={Boolean(errors.images)}
              aria-describedby={errors.images ? 'product-images-error' : undefined}
            />
            {values.images.length > 1 && (
              <button
                type="button"
                className="pm-link-button"
                aria-label={`Remove image ${index + 1}`}
                onClick={() => setField('images', values.images.filter((_, i) => i !== index))}
              >
                Remove
              </button>
            )}
          </div>
        ))}
        {errors.images && <p className="pm-field-error" id="product-images-error">{errors.images}</p>}
        <button type="button" className="pm-button pm-button-quiet" onClick={() => setField('images', [...values.images, ''])}>
          Add another image
        </button>
      </fieldset>

      <div className="pm-actions">
        <button type="submit" className="pm-button" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button>
        <Link to="/admin/products" className="pm-button pm-button-quiet">Cancel</Link>
      </div>
    </form>
  );
}
