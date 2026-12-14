# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Project setup and state management

- **Did:** Created the repository and working branch,
  configured Node.js 24, installed dependencies,
  and successfully built the starter project.
- **Options considered:** useState and useReducer
  for managing saved locations.
- **Decision & justification:** Chose useReducer
  for convenient management of adding, removing,
  and updating saved locations.
- **Concepts explained:** State management,
  reducer actions, dispatch, and component structure.
- **TODO:** Implement the search interface,
  weather fetching, and saved locations.

## 2026-12-09 — Search state architecture

- **Did:** Planned the search interface.
- **Options considered:** Local state in SearchBar
  or lifted state in App.
- **Decision & justification:** Chose to store search
  state in App to support city suggestions while typing.
- **Concepts explained:** Lifting state up, controlled
  inputs, props, and callbacks.
- **TODO:** Implement SearchBar and city autocomplete.

### 2026-12-09 — Search interface

- Defined Units, Status and SavedLocation types.
- Implemented the SearchBar functional component.
- Added controlled city input and temperature unit selection.
- Managed search state in App using useState.
- Connected SearchBar to App through typed props.

### 2026-12-11 — Current weather API

- Implemented weather fetching by geographic coordinates.
- Added support for request cancellation.
- Normalized weather response to the Weather interface.
- Used Celsius as the internal temperature format.

### 2026-12-11 — Autocomplete and weather display

- Implemented city autocomplete with a 300ms debounce.
- Added cancellation of outdated autocomplete requests.
- Connected city selection to current weather fetching.
- Added loading and error states.
- Implemented Celsius and Fahrenheit conversion.
- Reset previous city selection when the search input changes.

### 2026-12-11 — Search and weather refactoring

- Extracted city autocomplete into useCitySearch.
- Extracted weather fetching into useWeather.
- Created CitySuggestions and WeatherCard components.
- Separated presentation from data fetching logic.
- Reduced App component complexity.

### 2026-12-11 — Saved locations reducer

- Implemented saved locations state management using a reducer.
- Added location creation and removal actions.
- Prevented duplicate saved locations.
- Added individual temperature unit updates.
- Implemented loading, success and error state transitions.
- Used immutable state updates with map and filter.

### 2026-12-11 — Saved locations integration

- Connected saved locations reducer to the application.
- Created useSavedLocations custom hook.
- Implemented saving and removing locations.
- Prevented duplicate saved locations.
- Extracted search state and handlers into useWeatherSearch.
- Reduced App component complexity.

### Saved locations persistence and weather updates

- Added localStorage persistence for saved locations.
- Used lazy reducer initialization to restore saved locations.
- Implemented independent temperature units for saved locations.
- Added weather refresh with loading, success, and error states.
- Connected saved location controls to reducer actions.
- Reused WeatherCard to display saved location weather.
- Extracted location creation logic to keep App within the lint limit.

### Weather request lifecycle

- Added cancellation for outdated weather requests.
- Added independent AbortController instances for saved locations.
- Added cleanup when removing locations and unmounting.
- Extracted refresh logic to keep the hook maintainable.

### Automatic weather refresh

- Added automatic weather refresh for saved locations on startup.
- Reused existing request cancellation and cleanup logic.

### Automatic weather refresh

- Added automatic weather refresh for saved locations on startup.
- Reused existing request cancellation and cleanup logic.

### Testing and validation

- Added reducer tests for all saved location actions.
- Added mocked API tests for successful and failed requests.
- Added integration tests for city search, saving and removing locations, and switching temperature units.
- Fixed lint warnings in test files.
- Passed all 16 tests.
- Coverage: statements 80.45%, branches 62.5%, functions 83.92%, lines 82.2%.
- Production build and coaching harness verification passed.

### Weatherly UI improvements

- Added Weatherly branding and responsive layout.
- Improved current weather and saved location cards.
- Added weather condition icons and descriptions.
- Added last updated time.
- Added parameterized weather condition tests.
- Achieved 82.56% statement and 83.42% line coverage.
