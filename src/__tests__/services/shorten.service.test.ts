import { shorten } from '../../services/shorten.service';
import { describe, expect, it } from 'vitest';

describe('Shorten Service', () => {
  describe('shorten', () => {
    it('should truncate string if it is longer than 24 characters', () => {
      const result = shorten('This is a very long string that should be shortened');
      expect(result).toBe('This is a very long str...');
    });

    it('should return the string as is if it is shorter than 24 characters', () => {
      const result = shorten('Short');
      expect(result).toBe('Short');
    });

    it('should return undefined if the input is empty', () => {
      const result = shorten('');
      expect(result).toBeUndefined();
    });
  });
});
