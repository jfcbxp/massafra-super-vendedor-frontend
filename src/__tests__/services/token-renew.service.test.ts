import { useTokenRenewService } from '../../services/token-renew.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

vi.mock('../../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    post: vi.fn().mockResolvedValue({ data: { token: 'new-token-456' } }),
  }),
}));

describe('Token Renew Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should renew the token', async () => {
    const tokenRenewService = useTokenRenewService();
    const token = { token: 'old-token' };
    const result = await tokenRenewService.renewToken(token);
    expect(result).toEqual({ token: 'new-token-456' });
  });
});
