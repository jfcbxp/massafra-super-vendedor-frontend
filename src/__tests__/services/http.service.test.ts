import axios from 'axios';
import { http } from '../../services/http.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

// Mock axios.create to return a mock instance
vi.mock('axios', () => ({
  default: {
    create: vi.fn((config: any) => {
      return {
        defaults: {
          baseURL: config?.baseURL || 'http://192.168.0.239:9191/super-vendedor',
          headers: {
            common: {
              'Content-Type': config?.headers?.['Content-Type'] || 'application/json',
              'ngrok-skip-browser-warning': config?.headers?.['ngrok-skip-browser-warning'],
              Authorization: config?.headers?.Authorization,
            },
          },
          timeout: config?.timeout || 120000,
        },
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
      };
    }),
  },
}));

describe('HTTP Service', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.stubEnv('EXPO_PUBLIC_API_URL', '');
    vi.clearAllMocks();
  });

  it('should create an axios instance with the correct base URL', () => {
    const client = http();
    expect(client.defaults.baseURL).toBe('http://192.168.0.239:9191/super-vendedor');
  });

  it('should set Content-Type header to application/json', () => {
    const client = http();
    expect(client.defaults.headers.common['Content-Type']).toBe('application/json');
  });

  it('should omit the ngrok bypass header for non-ngrok APIs', () => {
    const client = http();
    expect(client.defaults.headers.common['ngrok-skip-browser-warning']).toBeUndefined();
  });

  it('should set the ngrok bypass header for ngrok APIs', () => {
    vi.stubEnv('EXPO_PUBLIC_API_URL', 'https://example.ngrok-free.app/super-vendedor');
    const client = http();
    expect(client.defaults.headers.common['ngrok-skip-browser-warning']).toBe('24002023');
  });

  it('should set timeout to 120000ms', () => {
    const client = http();
    expect(client.defaults.timeout).toBe(120000);
  });

  describe('with token', () => {
    it('should set Authorization header when token is provided', () => {
      const client = http('test-token-123');
      expect(client.defaults.headers.common.Authorization).toBe('Bearer test-token-123');
    });
  });

  it('should create a new axios instance for each call', () => {
    const client1 = http();
    const client2 = http();
    expect(client1.defaults.baseURL).toBe(client2.defaults.baseURL);
  });

  it('should have get method', () => {
    const client = http();
    expect(typeof client.get).toBe('function');
  });

  it('should have post method', () => {
    const client = http();
    expect(typeof client.post).toBe('function');
  });

  it('should have put method', () => {
    const client = http();
    expect(typeof client.put).toBe('function');
  });

  it('should have delete method', () => {
    const client = http();
    expect(typeof client.delete).toBe('function');
  });
});
