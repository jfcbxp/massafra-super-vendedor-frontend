import { User } from '../../models/user.model';
import { Token } from '../../models/token.model';
import { describe, expect, it } from 'vitest';

describe('User Model', () => {
    it('should have the correct structure', () => {
        const user: User = {
            sub: 'user123',
            role: ['admin'],
            fullName: 'John Doe',
            exp: Math.floor(Date.now() / 1000) + 3600,
            iat: Math.floor(Date.now() / 1000),
        };
        expect(user.sub).toBe('user123');
        expect(user.role).toContain('admin');
        expect(user.fullName).toBe('John Doe');
    });
});

describe('Token Model', () => {
    it('should have the correct structure', () => {
        const token: Token = {
            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        };
        expect(token.token).toBe('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    });
});
