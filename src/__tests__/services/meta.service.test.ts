import { useMetaService } from '../../services/meta.service';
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

describe('Meta Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
    mockGet.mockResolvedValue({ data: { code: 'ABC123', name: 'Meta A' } });
  });

  it('should get meta data by code', async () => {
    const metaService = useMetaService();
    const result = await metaService.get('ABC123');
    expect(result).toEqual({ code: 'ABC123', name: 'Meta A' });
    expect(mockGet).toHaveBeenCalledWith('/meta/ABC123', { params: { empresa: '01' } });
  });
});
