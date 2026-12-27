import { useTheme } from '../context/useTheme';
import { Link } from 'react-router-dom';
import { useShopStore, selectTotalPrice, selectTotalQuantity } from '../store/useShopStore';

export function CartPage() {
  const { theme } = useTheme();
  const products = useShopStore((state) => state.products);
  const cart = useShopStore((state) => state.cart);

  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeItem = useShopStore((state) => state.removeItem);
  const clearCart = useShopStore((state) => state.clearCart);

  const totalPrice = useShopStore(selectTotalPrice);
  const totalQuantity = useShopStore(selectTotalQuantity);

  return (
    <section className="cart-page">
      <h1>Shopping cart</h1>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Discover our collection and find something you love.</p>

          <Link to="/" className="hero-button">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => {
              const product = products.find((entry) => entry.id === item.productId);

              if (!product) {
                return null;
              }

              return (
                <article className="cart-item" key={product.id}>
                  <img
                    src={
                      theme === 'dark'
                        ? product.image.replace('/products/', '/products/dark/')
                        : product.image
                    }
                    alt={product.title}
                  />

                  <div className="cart-item-info">
                    <span className="product-category">{product.category}</span>

                    <h2>{product.title}</h2>

                    <p>${product.price.toFixed(2)}</p>

                    <div className="cart-quantity">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.title}`}
                        onClick={() => updateQuantity(product.id, item.quantity - 1)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.title}`}
                        onClick={() => updateQuantity(product.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="cart-item-price">${(product.price * item.quantity).toFixed(2)}</p>

                    <button
                      type="button"
                      className="cart-remove"
                      aria-label={`Remove ${product.title}`}
                      onClick={() => removeItem(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}

            <button type="button" className="cart-remove" onClick={clearCart}>
              Clear cart
            </button>
          </div>

          <aside className="cart-summary">
            <h2>Order summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <div className="summary-row summary-total">
              <span>Total</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <Link to="/" className="cart-action">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
