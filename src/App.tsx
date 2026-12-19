/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { Routes, Route } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { CatalogLayout } from './layouts/CatalogLayout';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CharacterDetails } from './pages/CharacterDetails';
export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<CatalogLayout />}>
          <Route path="character/:id" element={<CharacterDetails />} />
        </Route>

        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
