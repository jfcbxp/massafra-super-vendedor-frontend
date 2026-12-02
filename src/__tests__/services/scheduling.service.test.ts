import { useSchedulingService } from '../../services/scheduling.service';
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
    get: vi.fn().mockResolvedValue({ data: [{ id: 1, code: 'C001', data: '2024-01-01', hora: '10:00' }] }),
    post: vi.fn().mockResolvedValue({ data: null }),
    put: vi.fn().mockResolvedValue({ data: null }),
    delete: vi.fn().mockResolvedValue({ data: null }),
  }),
}));

describe('Scheduling Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateToken.mockResolvedValue({ token: 'mock-token' });
  });

  it('should get scheduling list', async () => {
    const schedulingService = useSchedulingService();
    const result = await schedulingService.get('C001');
    expect(result).toEqual([{ id: 1, code: 'C001', data: '2024-01-01', hora: '10:00' }]);
  });

  it('should post a new scheduling without returning data', async () => {
    const schedulingService = useSchedulingService();
    await expect(schedulingService.post({ code: 'C001', data: '2024-01-02', hora: '11:00' } as any)).resolves.toBeUndefined();
  });

  it('should remove a scheduling without returning data', async () => {
    const schedulingService = useSchedulingService();
    await expect(schedulingService.remove('C001', 1)).resolves.toBeUndefined();
  });
});
