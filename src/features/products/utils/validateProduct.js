export const emptyProduct = {
  name: '',
  categoryId: '',
  price: '',
  stock: '',
  shortDescription: '',
  description: '',
  images: [''],
};

export const SHORT_DESCRIPTION_MAX = 120;

const isImageUrl = (value) => {
  if (value.startsWith('/')) return true;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Takes the raw form values (all strings) and returns { fieldName: message }.
export function validateProduct(values) {
  const errors = {};
  const name = values.name.trim();
  const price = values.price.trim();
  const stock = values.stock.trim();
  const short = values.shortDescription.trim();
  const images = values.images.map((url) => url.trim()).filter(Boolean);

  if (!name) errors.name = 'Enter a product name.';
  else if (name.length < 3 || name.length > 100) errors.name = 'Use between 3 and 100 characters.';

  if (!values.categoryId) errors.categoryId = 'Choose a category.';

  if (!price) errors.price = 'Enter a price.';
  else if (!/^\d+(\.\d{1,2})?$/.test(price)) errors.price = 'Use a number with up to 2 decimals, like 19.99.';
  else if (Number(price) <= 0) errors.price = 'The price must be more than 0.';

  if (!stock) errors.stock = 'Enter how many are in stock. Use 0 if there are none.';
  else if (!/^\d+$/.test(stock)) errors.stock = 'Use a whole number, 0 or more.';

  if (!short) errors.shortDescription = 'Enter a short description.';
  else if (short.length > SHORT_DESCRIPTION_MAX) errors.shortDescription = `Keep it to ${SHORT_DESCRIPTION_MAX} characters.`;

  if (values.description.trim().length < 20) errors.description = 'Write at least 20 characters.';

  if (images.length === 0) errors.images = 'Add at least one image address.';
  else if (!images.every(isImageUrl)) errors.images = 'Each address must start with http://, https:// or /.';

  return errors;
}

// Form strings -> the body sent to the API.
export const toPayload = (values) => ({
  name: values.name.trim(),
  categoryId: values.categoryId,
  price: Number(values.price),
  stock: Number(values.stock),
  shortDescription: values.shortDescription.trim(),
  description: values.description.trim(),
  images: values.images.map((url) => url.trim()).filter(Boolean),
});

// API product -> form strings.
export const toFormValues = (product) => ({
  name: product.name,
  categoryId: product.category?.id ?? '',
  price: String(product.price),
  stock: String(product.stock),
  shortDescription: product.shortDescription,
  description: product.description,
  images: product.images.length ? product.images : [''],
});
