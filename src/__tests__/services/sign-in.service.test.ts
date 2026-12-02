import { useSignInService } from '../../services/sign-in.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

vi.mock('../../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    post: vi.fn().mockResolvedValue({ data: { token: 'mock-token-123' } }),
  }),
}));

describe('SignIn Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should sign in and return token', async () => {
    const signInService = useSignInService();
    const result = await signInService.signIn('code123', 'password');
    expect(result).toEqual({ token: 'mock-token-123' });
  });
});
