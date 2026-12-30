# Product catalogue frontend (Member 2)

React + Vite. Runs without a backend, using built-in sample data.

```bash
npm install
npm run dev
```

## Pages

| Address | Page |
| --- | --- |
| `/products` | Listing, category navigation, price filter, sorting, search results |
| `/products/:id` | Product details, images, reviews |
| `/admin/products` | Product table with search and delete |
| `/admin/products/new`, `/admin/products/:id/edit` | Add / edit form with validation |

Filters are kept in the URL: `/products?q=mug&category=kitchen&min=10&max=50&sort=price-asc&page=1`

## Where things are

Everything belonging to this module is in `src/features/products`:

- `api/` – `productApi.js` picks the mock or the real backend
- `pages/`, `components/`, `hooks/`, `utils/`
- `products.css` – all classes start with `pm-`; theme colours are at the top
- `index.js` – what teammates may import

`src/app` is a temporary shell. Replace it with the team's shared layout.

## Merging with the team

1. Copy `src/features/products` into the shared project, plus `public/images/products` if you want the sample images.
2. Install `react-router-dom`, and copy the product routes from `src/app/App.jsx`.
3. **Header owner:** use `<SearchBar />`.
4. **Cart owner:** pass a button to the details page:
   `<ProductDetailPage renderActions={(product) => <AddToCart product={product} />} />`
5. **Member 5 (admin):** put the three `/admin/products` routes inside the admin shell and its login guard. This module does not check who is logged in.
6. **Login owner:** requests send `Authorization: Bearer <token>`, read from `localStorage.token`. Change this in `api/httpProductApi.js` if you store it differently.

## Connecting the backend

Copy `.env.example` to `.env`, set `VITE_USE_MOCK=false` and `VITE_API_URL`, then restart. The backend must allow requests (CORS) from the frontend's address.

| Request | Returns |
| --- | --- |
| `GET /products?search=&category=<slug>&minPrice=&maxPrice=&sort=&page=&limit=` | `{ items: [Product], total, page, totalPages }` |
| `GET /products/:id` | `Product`, or status 404 |
| `POST /products`, `PUT /products/:id` | The saved `Product` |
| `DELETE /products/:id` | Any success status |
| `GET /categories` | `[{ id, name, slug, image? }]` |

`sort` is `newest`, `price-asc`, `price-desc` or `rating`.

Product returned by the backend (`_id` also works in place of `id`):

```json
{
  "id": "1",
  "name": "Stoneware mug",
  "price": 14,
  "stock": 42,
  "shortDescription": "A 350 ml mug with a wide handle.",
  "description": "Full text",
  "images": ["https://example.com/mug.jpg"],
  "category": { "id": "1", "name": "Kitchen", "slug": "kitchen" },
  "rating": 4.6,
  "reviewCount": 38,
  "reviews": [{ "id": "r1", "author": "Name", "rating": 5, "comment": "Text" }]
}
```

`rating`, `reviewCount` and `reviews` are optional. Body sent when adding or editing: `name`, `price`, `stock`, `shortDescription`, `description`, `images`, `categoryId`.

Errors should return `{ "message": "...", "errors": { "name": "Already used" } }`. `errors` is optional and appears beside the matching form field.
