import { useBillingService } from '../../services/billing.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

const mockValidateToken = vi.fn().mockResolvedValue({ token: 'mock-token' });

vi.mock('../../context', () => ({
  Context: {
    _currentValue: { validateToken: vi.fn() },
  },
}));

// Override react's useContext to return our mock context value
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal() as any;
  return {
    ...actual,
    useContext: vi.fn(() => ({ validateToken: mockValidateToken })),
  };
});

vi.mock('../../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    get: vi.fn().mockResolvedValue({ data: [{ id: 1, orcamento: '100', empresa: 'Empresa A' }] }),
  }),
}));

describe('Billing Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
  });

  it('should get billing data by code and date', async () => {
    const billingService = useBillingService();
    const result = await billingService.get('code', '01/01/2024');
    expect(result).toEqual([{ id: 1, orcamento: '100', empresa: 'Empresa A' }]);
  });
});
