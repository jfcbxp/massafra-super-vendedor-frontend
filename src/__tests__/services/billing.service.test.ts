import { useBillingService } from '../../services/billing.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

const mockValidateToken = vi.fn().mockResolvedValue({ token: 'mock-token' });
const { mockGet } = vi.hoisted(() => ({ mockGet: vi.fn() }));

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
    useContext: vi.fn(() => ({ validateToken: mockValidateToken, company: '01' })),
  };
});

vi.mock('../../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    get: mockGet,
  }),
}));

describe('Billing Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
    mockGet.mockResolvedValue({ data: [{ id: 1, orcamento: '100', empresa: 'Empresa A' }] });
  });

  it('should get billing data by code and date', async () => {
    const billingService = useBillingService();
    const result = await billingService.get('code', '01/01/2024');
    expect(result).toEqual([{ id: 1, orcamento: '100', empresa: 'Empresa A' }]);
    expect(mockGet).toHaveBeenCalledWith('/faturamento/code/2024-01-01', { params: { empresa: '01' } });
  });
});
