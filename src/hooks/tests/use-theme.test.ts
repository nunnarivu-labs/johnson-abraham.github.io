import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useTheme } from '../use-theme.ts';

function mockColorScheme(prefersLight: boolean) {
  let changeListener: ((event: MediaQueryListEvent) => void) | undefined;

  const mediaQuery = {
    matches: prefersLight,
    media: '(prefers-color-scheme: light)',
    onchange: null,
    addEventListener: vi.fn(
      (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        changeListener = listener;
      },
    ),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQuery),
  );

  return {
    triggerChange(nextPrefersLight: boolean) {
      mediaQuery.matches = nextPrefersLight;
      changeListener?.({ matches: nextPrefersLight } as MediaQueryListEvent);
    },
  };
}

describe('useTheme', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme;
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts in dark mode when the system prefers dark', () => {
    mockColorScheme(false);

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBeNull();
  });

  it('starts in light mode when the system prefers light', () => {
    mockColorScheme(true);

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('theme')).toBeNull();
  });

  it('follows live system theme changes until the user manually toggles', () => {
    const scheme = mockColorScheme(false);

    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');

    act(() => {
      scheme.triggerChange(true);
    });
    expect(result.current.theme).toBe('light');

    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');

    act(() => {
      scheme.triggerChange(true);
    });
    expect(result.current.theme).toBe('dark');
  });

  it('respects a saved preference over the system theme', () => {
    mockColorScheme(true);
    window.localStorage.setItem('theme', 'dark');

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
