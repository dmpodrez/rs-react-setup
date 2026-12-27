import { useState } from 'react';
import { useShopStore } from '../store/useShopStore';
import { ProductCard } from '../components/ProductCard';

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <span className="hero-label">THE NEW COLLECTION</span>

        <h1>
          Technology.
          <br />
          Refined.
        </h1>

        <p>Exceptional tech for your everyday life.</p>

        <a className="hero-button" href="#products">
          Explore collection
        </a>
      </div>
    </div>
  );
}

export function CatalogPage() {
  const products = useShopStore((state) => state.products);
  const [category, setCategory] = useState<string | null>(null);

  const categories = [...new Set(products.map((product) => product.category))];

  const visibleProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  return (
    <section className="catalog">
      <Hero />

      <div className="catalog-heading" id="products">
        <h2>Discover our products</h2>
        <span>{visibleProducts.length} products</span>
      </div>

      <fieldset className="category-filters" aria-label="Filter by category">
        <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>
          All products
        </button>

        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </fieldset>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
