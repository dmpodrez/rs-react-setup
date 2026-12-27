import { NavLink, Outlet } from 'react-router-dom';

export function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Mini-shop</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
