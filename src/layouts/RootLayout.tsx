import { useShopStore, selectTotalQuantity, selectTotalPrice } from '../store/useShopStore';
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/useTheme';

function ShopHeader() {
  const totalQuantity = useShopStore(selectTotalQuantity);
  const totalPrice = useShopStore(selectTotalPrice);
  const { theme, toggleTheme } = useTheme();

  return (
    <header>
      <nav>
        <NavLink to="/" className="brand">
          NOVA.
        </NavLink>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
          </button>

          <NavLink to="/cart" className="nav-cart">
            <span>Cart</span>
            <span className="cart-badge">{totalQuantity}</span>
            <span className="cart-nav-total">${totalPrice.toFixed(2)}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export function RootLayout() {
  return (
    <>
      <ShopHeader />

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong className="footer-brand">NOVA.</strong>
            <p>Technology. Refined.</p>
          </div>

          <div className="footer-links">
            <NavLink to="/">Collection</NavLink>
            <NavLink to="/cart">Shopping cart</NavLink>
          </div>

          <span>Dzmitry Padrez · RS School project</span>
        </div>
      </footer>
    </>
  );
}
