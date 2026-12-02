import { useCostumerService } from '../../services/costumer.service';
import { vi, expect, it, describe, beforeEach } from 'vitest';

const mockValidateToken = vi.fn().mockResolvedValue({ token: 'mock-token' });

vi.mock('../../context', () => ({
  Context: { _currentValue: { validateToken: vi.fn() } },
}));

vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal() as any;
  return {
    ...actual,
    useContext: vi.fn(() => ({ validateToken: mockValidateToken })),
  };
});

vi.mock('../../services/http.service', () => ({
  http: vi.fn().mockReturnValue({
    get: vi.fn().mockResolvedValue({ data: [{ id: 1, codigo: 'C001', nome: 'Cliente A' }] }),
  }),
}));

describe('Costumer Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
  });

  it('should get costumer list by name', async () => {
    const costumerService = useCostumerService();
    const result = await costumerService.get('Cliente A');
    expect(result).toEqual([{ id: 1, codigo: 'C001', nome: 'Cliente A' }]);
  });
});
