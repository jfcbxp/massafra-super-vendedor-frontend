import { useMetaService } from '../../services/meta.service';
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
    get: vi.fn().mockResolvedValue({ data: { code: 'ABC123', name: 'Meta A' } }),
  }),
}));

describe('Meta Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
  });

  it('should get meta data by code', async () => {
    const metaService = useMetaService();
    const result = await metaService.get('ABC123');
    expect(result).toEqual({ code: 'ABC123', name: 'Meta A' });
  });
});
