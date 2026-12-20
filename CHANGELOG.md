# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router selection

- Decision: React Router in Declarative Mode.
- Rationale: Simple route configuration, nested routes
  with Outlet, and familiar React hooks without
  additional data-loading abstractions.

## 2026-12-17 — URL schema

- Decision: Use the root route for the character catalog.
- Pagination: /?page=1
- Search: /?page=1&search=rick
- Details: /character/:id?page=1
- About: /about
- Rationale: The catalog is the main feature of the
  application. Query parameters preserve pagination
  and search, while nested routes support character details.

## 2026-12-17 — Harness restoration

- Restored the original AI-COACH-RULES block in src/main.tsx after accidental removal during router integration.

## 2026-12-20 — API client

- Decision: Use the native Fetch API.
- Rationale: No additional dependencies are needed for GET requests, pagination and request cancellation.

## 2026-12-20 — Character fetching hook

- Decision: Use useState and useEffect in useCharacters.
- Rationale: Simple state management for loading, errors and paginated API results.
- Use AbortController to cancel outdated requests.

## 2026-12-20 — Catalog URL state

- Decision: Use useSearchParams for search and pagination.
- Rationale: Preserve catalog state in the URL and support browser navigation and page reloads.

## 2026-12-20 — Character details

- Decision: Extract character details fetching into a custom hook.
- Rationale: Separate API requests from UI rendering and reuse the existing request cancellation pattern.

## 2026-12-20 — Catalog UI design

- Decision: Use a dark dashboard with CSS Grid and green accents.
- Rationale: Keep the catalog readable and responsive without adding external UI dependencies.

## 2026-12-20 — Testing strategy

- Decision: Prefer integration tests with Vitest and React Testing Library, complemented by Playwright E2E tests.
- Rationale: Verify real user interactions, routing, URL state and API integration while avoiding unnecessary implementation-specific tests.
- API responses will be mocked to keep tests deterministic.

## 2026-12-20 — Playwright E2E strategy

Decision: Use the real Rick and Morty API for end-to-end tests.

Reason: Verify complete user journeys against the production
build, including real network requests and routing.

Trade-off: Tests depend on external API availability.

## 2026-12-20 — Playwright E2E strategy revision

- Decision: Replace live API requests with Playwright network mocks.
- Rationale: Live API requests caused intermittent test failures.
- Use deterministic fixtures to verify user-visible behavior.
- Keep inline test scenarios because the current suite is small.
- Cover search, pagination, opening and closing character details,
  initial application loading, and unknown routes.
- Trade-off: E2E tests do not verify external API availability.

## 2026-12-20 — URL normalization

- Decision: Use declarative Navigate to normalize pagination URLs.
- Rationale: Ensure the page parameter is always present before
  rendering the catalog.
- Preserve the current pathname and existing query parameters.
- Use replace to avoid redundant browser history entries.

## 2026-12-20 — Deployment

- Decision: Deploy to a separate Vercel project.
- Rationale: Keep the routing application independent
  from the previous Weather Dashboard project.
- Configure SPA fallback for nested routes.
- Use manual production deployments via Vercel CLI.
- Live URL: https://rick-morty-dmpodrez.vercel.app/
