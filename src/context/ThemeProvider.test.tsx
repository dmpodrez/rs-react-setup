import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from './useTheme';

function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <p>Current theme: {theme}</p>
      <button type="button" onClick={toggleTheme}>
        Switch theme
      </button>
    </>
  );
}

function renderTheme() {
  return render(
    <ThemeProvider>
      <ThemeConsumer />
    </ThemeProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();

  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  vi.unstubAllGlobals();
});

describe('System preferences and switching', () => {
  it('uses light mode when the system prefers light', () => {
    renderTheme();

    expect(screen.getByText('Current theme: light')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('uses dark mode when the system prefers dark', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    renderTheme();

    expect(screen.getByText('Current theme: dark')).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('switches between light and dark themes', async () => {
    const user = userEvent.setup();

    renderTheme();

    await user.click(screen.getByRole('button', { name: 'Switch theme' }));

    expect(screen.getByText('Current theme: dark')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch theme' }));

    expect(screen.getByText('Current theme: light')).toBeInTheDocument();
  });
});

describe('Persistence and provider usage', () => {
  it('persists the selected theme', async () => {
    const user = userEvent.setup();

    const { unmount } = renderTheme();

    await user.click(screen.getByRole('button', { name: 'Switch theme' }));

    expect(localStorage.getItem('nova-theme')).toBe('dark');

    unmount();

    renderTheme();

    expect(screen.getByText('Current theme: dark')).toBeInTheDocument();
  });

  it('prioritizes a saved theme over system preferences', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    localStorage.setItem('nova-theme', 'light');

    renderTheme();

    expect(screen.getByText('Current theme: light')).toBeInTheDocument();
  });

  it('rejects useTheme outside ThemeProvider', () => {
    expect(() => render(<ThemeConsumer />)).toThrow('useTheme must be used within ThemeProvider');
  });
});
