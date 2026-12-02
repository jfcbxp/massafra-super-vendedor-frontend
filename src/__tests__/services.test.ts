import { useSignInService } from '../services/sign-in.service';
import { useTokenRenewService } from '../services/token-renew.service';
import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    post: vi.fn().mockResolvedValue({ data: { token: 'mock-token' } }),
  }),
}));

describe('SignIn Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return token on successful sign in', async () => {
    const signInService = useSignInService();
    const result = await signInService.signIn('code123', 'password');
    expect(result).toEqual({ token: 'mock-token' });
  });
});

describe('Token Renew Service', () => {
  it('should renew the token', async () => {
    const tokenRenewService = useTokenRenewService();
    const token = { token: 'old-token' };
    const result = await tokenRenewService.renewToken(token);
    expect(result).toEqual({ token: 'mock-token' });
  });
});
