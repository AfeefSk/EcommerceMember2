// Components import from here, never from the mock or http files directly.
import * as http from './httpProductApi.js';
import * as mock from './mockProductApi.js';

const api = import.meta.env.VITE_USE_MOCK === 'false' ? http : mock;

export const {
  getProducts,
  getProduct,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} = api;
