import { NavLink, Outlet } from 'react-router';

export function RootLayout() {
  return (
    <>
      {/* Header with navigation */}
      <header>
        <h1>Rick &amp; Morty Explorer</h1>
        <nav>
          <NavLink to="/?page=1">Home</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
