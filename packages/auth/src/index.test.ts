import { describe, it, expect } from 'vitest';
import {
    hashPassword,
    verifyPassword,
    generateTokens,
    verifyToken,
    hasPermission,
    isRoleHigherOrEqual,
    loginSchema,
    registerSchema,
    AuthError,
} from '../src/index';

describe('Auth Package', () => {

    describe('Password Hashing', () => {
        it('hashes password correctly', async () => {
            const password = 'TestPassword123!';
            const hash = await hashPassword(password);

            expect(hash).not.toBe(password);
            expect(hash).toMatch(/^\$2[aby]?\$/);
        });

        it('verifies correct password', async () => {
            const password = 'TestPassword123!';
            const hash = await hashPassword(password);

            const isValid = await verifyPassword(password, hash);
            expect(isValid).toBe(true);
        });

        it('rejects incorrect password', async () => {
            const hash = await hashPassword('CorrectPassword');

            const isValid = await verifyPassword('WrongPassword', hash);
            expect(isValid).toBe(false);
        });
    });

    describe('JWT Tokens', () => {
        it('generates access and refresh tokens', () => {
            const tokens = generateTokens({
                userId: 'user123',
                email: 'test@example.com',
                role: 'user',
            });

            expect(tokens).toHaveProperty('accessToken');
            expect(tokens).toHaveProperty('refreshToken');
            expect(typeof tokens.accessToken).toBe('string');
            expect(typeof tokens.refreshToken).toBe('string');
        });

        it('verifies valid token', () => {
            const tokens = generateTokens({
                userId: 'user123',
                email: 'test@example.com',
                role: 'admin',
            });

            const payload = verifyToken(tokens.accessToken);
            expect(payload).toBeTruthy();
            expect(payload.userId).toBe('user123');
            expect(payload.role).toBe('admin');
        });

        it('rejects invalid token with AuthError', () => {
            expect(() => verifyToken('invalid.token.here')).toThrow(AuthError);
        });
    });

    describe('RBAC', () => {
        it('checks role hierarchy correctly', () => {
            expect(isRoleHigherOrEqual('super_admin', 'admin')).toBe(true);
            expect(isRoleHigherOrEqual('admin', 'user')).toBe(true);
            expect(isRoleHigherOrEqual('user', 'admin')).toBe(false);
            expect(isRoleHigherOrEqual('user', 'moderator')).toBe(false);
        });

        it('checks permissions correctly', () => {
            expect(hasPermission('admin', 'users', 'create')).toBe(true);
            expect(hasPermission('admin', 'users', 'delete')).toBe(true);
            expect(hasPermission('user', 'profile', 'read')).toBe(true);
            expect(hasPermission('user', 'profile', 'delete')).toBe(false);
        });
    });

    describe('Validation Schemas', () => {
        it('validates login schema', () => {
            const validData = {
                email: 'test@example.com',
                password: 'Password123!',
            };

            const result = loginSchema.safeParse(validData);
            expect(result.success).toBe(true);
        });

        it('rejects invalid login data', () => {
            const invalidData = {
                email: 'invalid-email',
                password: '123',
            };

            const result = loginSchema.safeParse(invalidData);
            expect(result.success).toBe(false);
        });

        it('validates register schema', () => {
            const validData = {
                email: 'test@example.com',
                password: 'Password123!',
                confirmPassword: 'Password123!',
                name: 'John Doe',
            };

            const result = registerSchema.safeParse(validData);
            expect(result.success).toBe(true);
        });
    });

    describe('AuthError', () => {
        it('creates error with code', () => {
            const error = new AuthError('Invalid credentials', 'INVALID_CREDENTIALS');

            expect(error.message).toBe('Invalid credentials');
            expect(error.code).toBe('INVALID_CREDENTIALS');
            expect(error.statusCode).toBe(401);
        });

        it('maps error codes to status codes', () => {
            const notFound = new AuthError('Not found', 'USER_NOT_FOUND');
            expect(notFound.statusCode).toBe(404);

            const expired = new AuthError('Token expired', 'TOKEN_EXPIRED');
            expect(expired.statusCode).toBe(401);
        });
    });
});
