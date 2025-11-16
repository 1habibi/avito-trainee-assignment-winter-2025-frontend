import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// Очистка после каждого теста
afterEach(() => {
  cleanup();
});

const localStorageMock = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getItem: (_key: string) => null,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setItem: (_key: string, _value: string) => {},
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  removeItem: (_key: string) => {},
  clear: () => {},
  length: 0,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  key: (_index: number) => null,
};

globalThis.localStorage = localStorageMock as Storage;

