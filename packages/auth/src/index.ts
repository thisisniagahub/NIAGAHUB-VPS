/**
 * @packages/auth - Authentication & Security for NIAGAHUB Consortium
 * 
 * A comprehensive authentication package providing:
 * - JWT token generation and verification
 * - Password hashing with bcrypt
 * - Role-Based Access Control (RBAC)
 * - Auth middleware for Express/Next.js
 * - Session management utilities
 */

import bcrypt from 'bcrypt';
import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken';
import { z } from 'zod';

// ==========================================
// CONFIGURATION
// ==========================================

const config = {
    jwt: {
        secret: process.env.JWT_SECRET || 'your-super-secret-key-change-in-production',
        accessTokenExpiry: '15m',
        refreshTokenExpiry: '7d',
    },
    password: {
        saltRounds: 12,
        minLength: 8,
    },
};

// ==========================================
// TYPES
// ==========================================

export interface TokenPayload {
    userId: string;
    email: string;
    role: UserRole;
    iat?: number;
    exp?: number;
}

export type UserRole = 'user' | 'admin' | 'moderator' | 'super_admin';

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

export interface Permission {
    resource: string;
    actions: ('create' | 'read' | 'update' | 'delete')[];
}

// ==========================================
// ZOD SCHEMAS
// ==========================================

export const loginSchema = z.object({
    email: z.string().email('Email tidak sah'),
    password: z.string().min(config.password.minLength, `Password minimum ${config.password.minLength} aksara`),
});

export const registerSchema = z.object({
    name: z.string().min(2, 'Nama minimum 2 aksara').max(100),
    email: z.string().email('Email tidak sah'),
    password: z.string()
        .min(config.password.minLength, `Password minimum ${config.password.minLength} aksara`)
        .regex(/[A-Z]/, 'Password perlu ada huruf besar')
        .regex(/[a-z]/, 'Password perlu ada huruf kecil')
        .regex(/[0-9]/, 'Password perlu ada nombor'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak sama',
    path: ['confirmPassword'],
});

export const resetPasswordSchema = z.object({
    password: z.string()
        .min(config.password.minLength, `Password minimum ${config.password.minLength} aksara`)
        .regex(/[A-Z]/, 'Password perlu ada huruf besar')
        .regex(/[a-z]/, 'Password perlu ada huruf kecil')
        .regex(/[0-9]/, 'Password perlu ada nombor'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak sama',
    path: ['confirmPassword'],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// ==========================================
// PASSWORD UTILITIES
// ==========================================

/**
 * Hash a password using bcrypt
 * 
 * @example
 * const hashedPassword = await hashPassword('user-password');
 */
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, config.password.saltRounds);
}

/**
 * Verify a password against its hash
 * 
 * @example
 * const isValid = await verifyPassword('user-password', storedHash);
 */
export async function verifyPassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

/**
 * Check password strength
 * Returns a score from 0-100
 */
export function checkPasswordStrength(password: string): {
    score: number;
    feedback: string[];
} {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) score += 20;
    else feedback.push('Password perlu minimum 8 aksara');

    if (password.length >= 12) score += 10;

    if (/[a-z]/.test(password)) score += 15;
    else feedback.push('Tambah huruf kecil');

    if (/[A-Z]/.test(password)) score += 15;
    else feedback.push('Tambah huruf besar');

    if (/[0-9]/.test(password)) score += 15;
    else feedback.push('Tambah nombor');

    if (/[^a-zA-Z0-9]/.test(password)) score += 15;
    else feedback.push('Tambah simbol (!@#$%^&*)');

    if (!/(.)\1{2,}/.test(password)) score += 10;
    else feedback.push('Elakkan aksara berulang');

    return { score: Math.min(score, 100), feedback };
}

// ==========================================
// JWT TOKEN UTILITIES
// ==========================================

/**
 * Generate access and refresh tokens
 * 
 * @example
 * const tokens = generateTokens({ userId: 'user-id', email: 'user@example.com', role: 'user' });
 */
export function generateTokens(payload: Omit<TokenPayload, 'iat' | 'exp'>): AuthTokens {
    const accessTokenOptions: SignOptions = {
        expiresIn: config.jwt.accessTokenExpiry,
    };

    const refreshTokenOptions: SignOptions = {
        expiresIn: config.jwt.refreshTokenExpiry,
    };

    const accessToken = jwt.sign(payload, config.jwt.secret, accessTokenOptions);
    const refreshToken = jwt.sign(
        { ...payload, type: 'refresh' },
        config.jwt.secret,
        refreshTokenOptions
    );

    return {
        accessToken,
        refreshToken,
        expiresIn: 15 * 60, // 15 minutes in seconds
    };
}

/**
 * Verify and decode a JWT token
 * 
 * @example
 * const payload = verifyToken(token);
 */
export function verifyToken(token: string): TokenPayload {
    try {
        const decoded = jwt.verify(token, config.jwt.secret) as TokenPayload;
        return decoded;
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            throw new AuthError('Token telah tamat tempoh', 'TOKEN_EXPIRED');
        }
        if (error instanceof jwt.JsonWebTokenError) {
            throw new AuthError('Token tidak sah', 'INVALID_TOKEN');
        }
        throw new AuthError('Pengesahan gagal', 'AUTH_FAILED');
    }
}

/**
 * Decode a JWT without verifying (for debugging/inspection)
 */
export function decodeToken(token: string): JwtPayload | null {
    return jwt.decode(token) as JwtPayload | null;
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token: string): boolean {
    const decoded = decodeToken(token);
    if (!decoded?.exp) return true;
    return Date.now() >= decoded.exp * 1000;
}

/**
 * Extract token from Authorization header
 */
export function extractBearerToken(authHeader: string | undefined): string | null {
    if (!authHeader?.startsWith('Bearer ')) return null;
    return authHeader.substring(7);
}

// ==========================================
// ROLE-BASED ACCESS CONTROL (RBAC)
// ==========================================

/**
 * Permission matrix for each role
 */
const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
    user: [
        { resource: 'profile', actions: ['read', 'update'] },
        { resource: 'content', actions: ['create', 'read', 'update', 'delete'] },
        { resource: 'affiliate', actions: ['create', 'read', 'update', 'delete'] },
    ],
    moderator: [
        { resource: 'profile', actions: ['read', 'update'] },
        { resource: 'content', actions: ['create', 'read', 'update', 'delete'] },
        { resource: 'affiliate', actions: ['create', 'read', 'update', 'delete'] },
        { resource: 'reports', actions: ['read', 'update'] },
    ],
    admin: [
        { resource: '*', actions: ['create', 'read', 'update', 'delete'] },
    ],
    super_admin: [
        { resource: '*', actions: ['create', 'read', 'update', 'delete'] },
    ],
};

/**
 * Role hierarchy (higher roles include permissions of lower roles)
 */
const ROLE_HIERARCHY: Record<UserRole, number> = {
    user: 1,
    moderator: 2,
    admin: 3,
    super_admin: 4,
};

/**
 * Check if a role has permission for a specific action on a resource
 * 
 * @example
 * hasPermission('admin', 'users', 'delete') // true
 * hasPermission('user', 'users', 'delete') // false
 */
export function hasPermission(
    role: UserRole,
    resource: string,
    action: 'create' | 'read' | 'update' | 'delete'
): boolean {
    const permissions = ROLE_PERMISSIONS[role];
    if (!permissions) return false;

    return permissions.some((perm) => {
        const resourceMatch = perm.resource === '*' || perm.resource === resource;
        const actionMatch = perm.actions.includes(action);
        return resourceMatch && actionMatch;
    });
}

/**
 * Check if roleA is higher or equal to roleB in hierarchy
 */
export function isRoleHigherOrEqual(roleA: UserRole, roleB: UserRole): boolean {
    return ROLE_HIERARCHY[roleA] >= ROLE_HIERARCHY[roleB];
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: UserRole): Permission[] {
    return ROLE_PERMISSIONS[role] || [];
}

// ==========================================
// AUTH ERROR CLASS
// ==========================================

export type AuthErrorCode =
    | 'INVALID_CREDENTIALS'
    | 'TOKEN_EXPIRED'
    | 'INVALID_TOKEN'
    | 'UNAUTHORIZED'
    | 'FORBIDDEN'
    | 'AUTH_FAILED'
    | 'USER_NOT_FOUND'
    | 'EMAIL_EXISTS'
    | 'WEAK_PASSWORD';

export class AuthError extends Error {
    public code: AuthErrorCode;
    public statusCode: number;

    constructor(message: string, code: AuthErrorCode) {
        super(message);
        this.name = 'AuthError';
        this.code = code;
        this.statusCode = this.getStatusCode(code);
        Error.captureStackTrace(this, this.constructor);
    }

    private getStatusCode(code: AuthErrorCode): number {
        const statusCodes: Record<AuthErrorCode, number> = {
            INVALID_CREDENTIALS: 401,
            TOKEN_EXPIRED: 401,
            INVALID_TOKEN: 401,
            UNAUTHORIZED: 401,
            FORBIDDEN: 403,
            AUTH_FAILED: 401,
            USER_NOT_FOUND: 404,
            EMAIL_EXISTS: 409,
            WEAK_PASSWORD: 400,
        };
        return statusCodes[code] || 500;
    }
}

// ==========================================
// MIDDLEWARE (Express/Next.js Compatible)
// ==========================================

/**
 * Express-style auth middleware
 * 
 * @example
 * app.use('/api/protected', authenticate);
 */
export function createAuthMiddleware() {
    return (
        req: { headers: { authorization?: string }; user?: TokenPayload },
        res: { status: (code: number) => { json: (data: unknown) => void } },
        next: () => void
    ) => {
        const token = extractBearerToken(req.headers.authorization);

        if (!token) {
            return res.status(401).json({ error: 'Token tidak dijumpai' });
        }

        try {
            const payload = verifyToken(token);
            req.user = payload;
            next();
        } catch (error) {
            if (error instanceof AuthError) {
                return res.status(error.statusCode).json({ error: error.message });
            }
            return res.status(401).json({ error: 'Pengesahan gagal' });
        }
    };
}

/**
 * Role requirement middleware
 * 
 * @example
 * app.delete('/api/users/:id', authenticate, requireRole('admin'), deleteUser);
 */
export function requireRole(...allowedRoles: UserRole[]) {
    return (
        req: { user?: TokenPayload },
        res: { status: (code: number) => { json: (data: unknown) => void } },
        next: () => void
    ) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Tidak dibenarkan' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Akses ditolak' });
        }

        next();
    };
}

/**
 * Permission requirement middleware
 * 
 * @example
 * app.post('/api/posts', authenticate, requirePermission('content', 'create'), createPost);
 */
export function requirePermission(
    resource: string,
    action: 'create' | 'read' | 'update' | 'delete'
) {
    return (
        req: { user?: TokenPayload },
        res: { status: (code: number) => { json: (data: unknown) => void } },
        next: () => void
    ) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Tidak dibenarkan' });
        }

        if (!hasPermission(req.user.role, resource, action)) {
            return res.status(403).json({
                error: `Tidak mempunyai kebenaran untuk ${action} ${resource}`
            });
        }

        next();
    };
}

// ==========================================
// SESSION UTILITIES
// ==========================================

/**
 * Generate a secure session ID
 */
export function generateSessionId(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const length = 64;
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Create session expiry time
 */
export function createSessionExpiry(days: number = 7): Date {
    return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
}

// ==========================================
// EXPORTS
// ==========================================

export const auth = {
    // Password
    hashPassword,
    verifyPassword,
    checkPasswordStrength,

    // JWT
    generateTokens,
    verifyToken,
    decodeToken,
    isTokenExpired,
    extractBearerToken,

    // RBAC
    hasPermission,
    isRoleHigherOrEqual,
    getRolePermissions,

    // Middleware
    createAuthMiddleware,
    requireRole,
    requirePermission,

    // Session
    generateSessionId,
    createSessionExpiry,

    // Schemas
    schemas: {
        login: loginSchema,
        register: registerSchema,
        resetPassword: resetPasswordSchema,
    },
};

export default auth;
