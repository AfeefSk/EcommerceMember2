// Talks to the real backend. If its response shape differs from the README,
// change toProduct / toCategory here and no component needs to change.
import { ApiError } from './ApiError.js';

const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  // Agree on this key with whoever builds login.
  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      signal,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Could not reach the server. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(data?.message ?? `The server returned an error (${response.status}).`, {
      status: response.status,
      fieldErrors: data?.errors ?? {},
    });
  }
  return data;
}

const toCategory = (c) => ({
  id: String(c.id ?? c._id),
  name: c.name,
  slug: c.slug,
  image: c.image ?? null,
});

const toProduct = (p) => ({
  id: String(p.id ?? p._id),
  name: p.name,
  price: Number(p.price),
  shortDescription: p.shortDescription ?? '',
  description: p.description ?? '',
  images: p.images ?? [],
  stock: p.stock ?? 0,
  category: p.category ? toCategory(p.category) : null,
  rating: p.rating ?? null,
  reviewCount: p.reviewCount ?? 0,
  reviews: p.reviews ?? [],
});

export async function getProducts(params = {}, { signal } = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== '' && value != null)
  );
  const data = await request(`/products?${query}`, { signal });
  return { ...data, items: data.items.map(toProduct) };
}

export async function getProduct(id, { signal } = {}) {
  return toProduct(await request(`/products/${encodeURIComponent(id)}`, { signal }));
}

export async function getCategories({ signal } = {}) {
  return (await request('/categories', { signal })).map(toCategory);
}

export async function createProduct(values) {
  return toProduct(await request('/products', { method: 'POST', body: values }));
}

export async function updateProduct(id, values) {
  return toProduct(
    await request(`/products/${encodeURIComponent(id)}`, { method: 'PUT', body: values })
  );
}

export async function deleteProduct(id) {
  await request(`/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
