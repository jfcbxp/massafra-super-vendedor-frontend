import { useWalletService } from '../../services/wallet.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

const mockValidateToken = vi.fn().mockResolvedValue({ token: 'mock-token' });
const { mockGet } = vi.hoisted(() => ({ mockGet: vi.fn() }));

vi.mock('../../context', () => ({
  Context: { _currentValue: { validateToken: vi.fn() } },
}));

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

describe('Wallet Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
    mockGet.mockResolvedValue({ data: [{ id: 1, codigo: 'C001', nomeCliente: 'Cliente A', empresa: '01' }] });
  });

  it('should get wallet list', async () => {
    const walletService = useWalletService();
    const result = await walletService.get('code123');
    expect(result).toEqual([{ id: 1, codigo: 'C001', nomeCliente: 'Cliente A', empresa: '01' }]);
    expect(mockGet).toHaveBeenCalledWith('/carteira/000001/code123', { params: { empresa: '01' } });
  });
});
