
import { Token } from '../../models/token.model';
import { expect, it, describe } from 'vitest';

describe('Token Model', () => {
  describe('Token', () => {
    it('should have token property', () => {
      const token: Token = { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' };
      expect(token.token).toBe('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    });

    it('should have refreshToken property (optional)', () => {
      const token: Token = { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9', refreshToken: 'refresh-token-123' };
      expect(token.refreshToken).toBe('refresh-token-123');
    });
  });
});
