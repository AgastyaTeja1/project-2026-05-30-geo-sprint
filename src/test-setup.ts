/// <reference types="vitest/globals" />
import '@testing-library/jest-dom';

// Suppress react-simple-maps fetch errors in tests
(global as unknown as Record<string, unknown>).fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: async () => ({ type: 'Topology', objects: { countries: { type: 'GeometryCollection', geometries: [] } }, arcs: [] }),
});

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
