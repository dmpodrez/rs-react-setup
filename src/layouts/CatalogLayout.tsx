import { Outlet } from 'react-router';
export function CatalogLayout() {
  return (
    <>
      <section>
        <h2>Character Catalog</h2>
      </section>
      <aside>
        <Outlet />
      </aside>
    </>
  );
}
