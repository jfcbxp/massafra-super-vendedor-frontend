// Setup file for vitest (used via vitest.config.ts setupFiles)
import axios from 'axios';
import { vi } from 'vitest';

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
      defaults: { baseURL: '', headers: { common: {} }, timeout: 0 },
    })),
  },
}));
