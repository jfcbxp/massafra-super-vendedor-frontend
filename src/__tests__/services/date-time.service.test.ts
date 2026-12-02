import { getDateNow, fixTime, adjustDate, adjustTime } from '../../services/date.time.service';
import { describe, expect, it } from 'vitest';

describe('DateTime Service', () => {
  describe('getDateNow', () => {
    it('should return the current date in DD/MM/YYYY format', () => {
      const date = getDateNow();
      expect(date).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
    });
  });

  describe('fixTime', () => {
    it('should fix time format from HHMM to HH:MM', () => {
      expect(fixTime('1430')).toBe('14:30');
      expect(fixTime('0900')).toBe('09:00');
    });
  });

  describe('adjustDate', () => {
    it('should adjust date to current year', () => {
      expect(adjustDate('01/01/2020')).toBeTruthy();
    });
  });

  describe('adjustTime', () => {
    it('should adjust hour to max 23', () => {
      expect(adjustTime('25:30')).toBe('23:30');
    });
    it('should adjust minute to max 59', () => {
      expect(adjustTime('14:60')).toBe('14:59');
    });
  });
});
