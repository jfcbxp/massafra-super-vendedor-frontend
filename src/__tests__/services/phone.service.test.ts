import { adjustPhone } from '../../services/phone.service';
import { describe, expect, it } from 'vitest';

describe('Phone Service', () => {
  describe('adjustPhone', () => {
    it('should format an 11-digit number with DDD', () => {
      expect(adjustPhone('11999999999')).toBe('(11) 99999-9999');
    });

    it('should format a 10-digit number by adding 9 after DDD', () => {
      expect(adjustPhone('1199999999')).toBe('(11) 99999-9999');
    });

    it('should return string unchanged when shorter than 10 digits', () => {
      expect(adjustPhone('9999999')).toBe('9999999');
    });

    it('should strip spaces and hyphens before formatting', () => {
      expect(adjustPhone('11 9 9999-9999')).toBe('(11) 99999-9999');
    });
  });
});
