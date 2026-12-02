
import { User } from '../../models/user.model';
import { expect } from 'vitest';

describe('User Model', () => {
  describe('User', () => {
    it('should have sub property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) };
      expect(user.sub).toBe('user123');
    });

    it('should have role property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) };
      expect(user.role).toContain('admin');
    });

    it('should have fullName property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) };
      expect(user.fullName).toBe('John Doe');
    });

    it('should have exp property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) };
      expect(typeof user.exp).toBe('number');
    });

    it('should have iat property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) };
      expect(typeof user.iat).toBe('number');
    });

    it('should have picture property', () => {
      const user: User = { sub: 'user123', role: ['admin'], fullName: 'John Doe', exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000), picture: 'https://example.com/avatar.jpg' };
      expect(user.picture).toBe('https://example.com/avatar.jpg');
    });
  });
});
