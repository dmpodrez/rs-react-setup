import type { Product } from '../types/shop';
import { useShopStore } from '../store/useShopStore';
import { useTheme } from '../context/useTheme';

export function ProductCard({ product }: { product: Product }) {
  const { theme } = useTheme();
  const addItem = useShopStore((state) => state.addItem);

  const quantity = useShopStore(
    (state) => state.cart.find((item) => item.productId === product.id)?.quantity ?? 0,
  );

  const image =
    theme === 'dark' ? product.image.replace('/products/', '/products/dark/') : product.image;

  return (
    <article className="product-card">
      <div className="product-media">
        <img className="product-image" src={image} alt={product.title} loading="lazy" />

        <span className="product-cart-badge" aria-live="polite">
          {quantity > 0 ? `In cart: ${quantity}` : ''}
        </span>
      </div>

      <span className="product-category">{product.category}</span>
      <h2>{product.title}</h2>
      <p>{product.description}</p>

      <p className="product-price">${product.price.toFixed(2)}</p>

      <button type="button" onClick={() => addItem(product.id)}>
        Add to cart
      </button>
    </article>
  );
}
