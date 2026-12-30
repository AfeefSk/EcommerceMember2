// Fake backend with the same functions as httpProductApi.js.
// Admin changes are kept in localStorage; clear the key below to reset them.
import { ApiError } from './ApiError.js';
import { categories, products as seedProducts } from './mockData.js';

const STORAGE_KEY = 'mock-products-v1';
const wait = () => new Promise((resolve) => setTimeout(resolve, 350));

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? seedProducts;
  } catch {
    return seedProducts;
  }
}
const save = (products) => localStorage.setItem(STORAGE_KEY, JSON.stringify(products));

function withCategory({ categoryId, ...product }) {
  return { ...product, category: categories.find((c) => c.id === categoryId) ?? null };
}

function findIndex(products, id) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) throw new ApiError('Product not found.', { status: 404 });
  return index;
}

const sorters = {
  newest: (a, b) => Number(b.id) - Number(a.id),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
};

export async function getProducts(params = {}) {
  await wait();
  const { search, category, minPrice, maxPrice, sort, page = 1, limit = 12 } = params;
  const words = (search ?? '').toLowerCase().split(/\s+/).filter(Boolean);

  const matches = load()
    .map(withCategory)
    .filter((p) => {
      const text = `${p.name} ${p.shortDescription} ${p.description} ${p.category?.name}`.toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!category || p.category?.slug === category) &&
        (!minPrice || p.price >= Number(minPrice)) &&
        (!maxPrice || p.price <= Number(maxPrice))
      );
    })
    .sort(sorters[sort] ?? sorters.newest);

  const start = (page - 1) * limit;
  return {
    items: matches.slice(start, start + limit),
    total: matches.length,
    page,
    totalPages: Math.max(1, Math.ceil(matches.length / limit)),
  };
}

export async function getProduct(id) {
  await wait();
  const products = load();
  return withCategory(products[findIndex(products, id)]);
}

export async function getCategories() {
  await wait();
  return categories;
}

export async function createProduct(values) {
  await wait();
  const products = load();
  const id = String(Math.max(0, ...products.map((p) => Number(p.id))) + 1);
  const product = { ...values, id, rating: null, reviewCount: 0, reviews: [] };
  save([...products, product]);
  return withCategory(product);
}

export async function updateProduct(id, values) {
  await wait();
  const products = [...load()];
  const index = findIndex(products, id);
  products[index] = { ...products[index], ...values };
  save(products);
  return withCategory(products[index]);
}

export async function deleteProduct(id) {
  await wait();
  const products = load();
  findIndex(products, id);
  save(products.filter((p) => p.id !== id));
}
