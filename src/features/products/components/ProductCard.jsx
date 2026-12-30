import { Link } from 'react-router-dom';
import { formatPrice, toneClass } from '../utils/format.js';
import ProductImage from './ProductImage.jsx';
import RatingStars from './RatingStars.jsx';

export default function ProductCard({ product }) {
  return (
    <article className="pm-card">
      <div className={`pm-card-image ${toneClass(product.category)}`}>
        <ProductImage src={product.images[0]} alt="" />
        {product.stock === 0 && <span className="pm-badge">Out of stock</span>}
      </div>
      <div className="pm-card-heading">
        <h2><Link to={`/products/${product.id}`}>{product.name}</Link></h2>
        <span className="pm-price">{formatPrice(product.price)}</span>
      </div>
      <p>{product.shortDescription}</p>
      <RatingStars rating={product.rating} count={product.reviewCount} />
    </article>
  );
}
