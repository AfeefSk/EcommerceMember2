import { Link } from 'react-router-dom';
import { toneClass } from '../utils/format.js';

export default function CategoryNav({ categories, active, hrefFor }) {
  return (
    <nav className="pm-categories" aria-label="Product categories">
      <Link to={hrefFor('')} className="pm-category pm-category-all" aria-current={!active ? 'page' : undefined}>
        <span>All products</span>
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          to={hrefFor(category.slug)}
          className={`pm-category ${toneClass(category)}`}
          aria-current={active === category.slug ? 'page' : undefined}
        >
          <span>{category.name}</span>
          {category.image && <img src={category.image} alt="" />}
        </Link>
      ))}
    </nav>
  );
}
