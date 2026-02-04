/**
 * @packages/utils - Shared Utility Functions for NIAGAHUB Consortium
 * 
 * A comprehensive collection of type-safe utility functions used across
 * all applications in the monorepo.
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ==========================================
// CLASSNAME UTILITIES
// ==========================================

/**
 * Merge Tailwind CSS classes with clsx support
 * Handles conditional classes and deduplication
 * 
 * @example
 * cn('px-4 py-2', isActive && 'bg-orange-500', 'hover:bg-orange-600')
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

// ==========================================
// CURRENCY FORMATTING
// ==========================================

/**
 * Format number as Malaysian Ringgit
 * 
 * @example
 * formatCurrency(1234.56) // "RM 1,234.56"
 * formatCurrency(1234.56, { compact: true }) // "RM 1.2K"
 */
export function formatCurrency(
    amount: number,
    options: {
        currency?: string;
        locale?: string;
        compact?: boolean;
        hideDecimals?: boolean;
    } = {}
): string {
    const {
        currency = 'MYR',
        locale = 'ms-MY',
        compact = false,
        hideDecimals = false,
    } = options;

    const formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        notation: compact ? 'compact' : 'standard',
        maximumFractionDigits: hideDecimals ? 0 : 2,
    });

    return formatter.format(amount);
}

// ==========================================
// DATE FORMATTING
// ==========================================

/**
 * Format date with locale support
 * 
 * @example
 * formatDate(new Date()) // "4 Feb 2026"
 * formatDate(new Date(), { format: 'full' }) // "Selasa, 4 Februari 2026"
 */
export function formatDate(
    date: Date | string | number,
    options: {
        locale?: string;
        format?: 'short' | 'medium' | 'long' | 'full';
        includeTime?: boolean;
    } = {}
): string {
    const {
        locale = 'ms-MY',
        format = 'medium',
        includeTime = false,
    } = options;

    const dateObj = new Date(date);

    const formatOptions: Intl.DateTimeFormatOptions = {
        short: { day: 'numeric', month: 'short', year: 'numeric' },
        medium: { day: 'numeric', month: 'short', year: 'numeric' },
        long: { day: 'numeric', month: 'long', year: 'numeric' },
        full: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
    }[format] || { day: 'numeric', month: 'short', year: 'numeric' };

    if (includeTime) {
        Object.assign(formatOptions, { hour: '2-digit', minute: '2-digit' });
    }

    return new Intl.DateTimeFormat(locale, formatOptions).format(dateObj);
}

/**
 * Format relative time (e.g., "2 hours ago", "in 3 days")
 */
export function formatRelativeTime(date: Date | string | number): string {
    const dateObj = new Date(date);
    const now = new Date();
    const diffMs = dateObj.getTime() - now.getTime();
    const diffSecs = Math.round(diffMs / 1000);
    const diffMins = Math.round(diffSecs / 60);
    const diffHours = Math.round(diffMins / 60);
    const diffDays = Math.round(diffHours / 24);

    const rtf = new Intl.RelativeTimeFormat('ms-MY', { numeric: 'auto' });

    if (Math.abs(diffDays) >= 1) return rtf.format(diffDays, 'day');
    if (Math.abs(diffHours) >= 1) return rtf.format(diffHours, 'hour');
    if (Math.abs(diffMins) >= 1) return rtf.format(diffMins, 'minute');
    return rtf.format(diffSecs, 'second');
}

// ==========================================
// STRING UTILITIES
// ==========================================

/**
 * Generate URL-safe slug from string
 * 
 * @example
 * slugify("Hello World!") // "hello-world"
 * slugify("Café Latte") // "cafe-latte"
 */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
        .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric
        .replace(/\s+/g, '-') // Replace spaces with dashes
        .replace(/-+/g, '-') // Remove consecutive dashes
        .replace(/^-+|-+$/g, ''); // Trim dashes from ends
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Basic XSS sanitization (removes script tags and event handlers)
 * Note: For production, use a proper sanitization library like DOMPurify
 */
export function sanitizeInput(input: string): string {
    return input
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/on\w+="[^"]*"/gi, '')
        .replace(/on\w+='[^']*'/gi, '');
}

// ==========================================
// PERFORMANCE UTILITIES
// ==========================================

/**
 * Debounce function - delays execution until pause in calls
 * 
 * @example
 * const debouncedSearch = debounce((query) => search(query), 300);
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
    fn: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    return (...args: Parameters<T>) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Throttle function - limits execution rate
 * 
 * @example
 * const throttledScroll = throttle(() => onScroll(), 100);
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
    fn: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle = false;

    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => { inThrottle = false; }, limit);
        }
    };
}

/**
 * Sleep/delay utility
 * 
 * @example
 * await sleep(1000); // Wait 1 second
 */
export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// ==========================================
// VALIDATION UTILITIES
// ==========================================

/**
 * Validate Malaysian phone number
 */
export function isValidMalaysianPhone(phone: string): boolean {
    // Supports formats: 01X-XXXXXXX, +601X-XXXXXXX, 601XXXXXXXXX
    const cleaned = phone.replace(/[\s-]/g, '');
    return /^(\+?60)?1[0-9]{8,9}$/.test(cleaned);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Check if string is empty or whitespace only
 */
export function isEmpty(value: string | null | undefined): boolean {
    return value === null || value === undefined || value.trim() === '';
}

// ==========================================
// OBJECT UTILITIES
// ==========================================

/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Pick specific keys from object
 */
export function pick<T extends object, K extends keyof T>(
    obj: T,
    keys: K[]
): Pick<T, K> {
    return keys.reduce(
        (acc, key) => {
            if (key in obj) acc[key] = obj[key];
            return acc;
        },
        {} as Pick<T, K>
    );
}

/**
 * Omit specific keys from object
 */
export function omit<T extends object, K extends keyof T>(
    obj: T,
    keys: K[]
): Omit<T, K> {
    const result = { ...obj };
    for (const key of keys) {
        delete result[key];
    }
    return result as Omit<T, K>;
}

// ==========================================
// TYPE UTILITIES
// ==========================================

/** Make all properties optional recursively */
export type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/** Make type nullable */
export type Nullable<T> = T | null;

/** Make type optional */
export type Optional<T> = T | undefined;

/** Extract array element type */
export type ArrayElement<T> = T extends readonly (infer E)[] ? E : never;

/** Make specific keys required */
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

/** Function type */
export type AsyncFunction<T = unknown> = (...args: unknown[]) => Promise<T>;

// ==========================================
// ARRAY UTILITIES
// ==========================================

/**
 * Group array items by key
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
    return array.reduce(
        (groups, item) => {
            const groupKey = String(item[key]);
            if (!groups[groupKey]) groups[groupKey] = [];
            groups[groupKey].push(item);
            return groups;
        },
        {} as Record<string, T[]>
    );
}

/**
 * Remove duplicates from array
 */
export function unique<T>(array: T[]): T[] {
    return [...new Set(array)];
}

/**
 * Chunk array into smaller arrays
 */
export function chunk<T>(array: T[], size: number): T[][] {
    return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
        array.slice(i * size, i * size + size)
    );
}

// ==========================================
// ID GENERATION
// ==========================================

/**
 * Generate a random ID (not cryptographically secure)
 */
export function generateId(length = 12): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from(
        { length },
        () => chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');
}

/**
 * Generate a short code (for affiliate links, etc.)
 */
export function generateShortCode(length = 8): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from(
        { length },
        () => chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');
}
