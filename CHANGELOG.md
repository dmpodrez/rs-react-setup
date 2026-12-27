# Decision log — Mini-shop (Task 3)

## 2026-12-25 — State management library

- **Did:** Selected the state management library for Task 3.
- **Options considered:** Redux Toolkit and Zustand. Compared store structure, selective subscriptions, persistence, and testing.
- **Decision & justification:** I chose Zustand because I already have experience with this library.
- **Concepts explained:** Global state, selective subscriptions, persistence middleware, and the connection between Zustand and TanStack Query in Task 4.
- **TODO:** Install Zustand and decide on the store structure.

## 2026-12-27 — Store architecture

- **Did:** Defined the global store structure and cart data model.
- **Options considered:** Single or separate stores, product IDs or full product objects in the cart, stored or derived totals.
- **Decision & justification:** I chose a single store because the application is a mini-shop with a small product catalog. Cart items contain only product IDs and quantities to avoid duplicating product data. Totals are derived from the current cart state to prevent inconsistencies.
- **Concepts explained:** Selective subscriptions, normalized state, derived values, and data consistency.
- **TODO:** Define TypeScript types and implement store actions.
