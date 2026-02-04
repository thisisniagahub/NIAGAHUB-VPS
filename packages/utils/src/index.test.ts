import { describe, it, expect } from 'vitest';
import {
    cn,
    formatCurrency,
    slugify,
    truncate,
    capitalize,
    isValidEmail,
    isValidMalaysianPhone,
    isEmpty,
    debounce,
    throttle,
    generateId,
    generateShortCode,
    deepClone,
    groupBy,
    unique,
    chunk,
} from '../src/index';

describe('Utils Package', () => {

    describe('cn (classname merger)', () => {
        it('merges classnames correctly', () => {
            expect(cn('foo', 'bar')).toBe('foo bar');
        });

        it('handles conditional classes', () => {
            expect(cn('base', false && 'hidden', 'visible')).toBe('base visible');
        });

        it('merges tailwind conflicting classes', () => {
            expect(cn('p-4', 'p-6')).toBe('p-6');
        });
    });

    describe('formatCurrency', () => {
        it('formats to MYR by default', () => {
            const result = formatCurrency(1000);
            expect(result).toContain('1,000');
            expect(result).toMatch(/RM|MYR/);
        });

        it('handles compact format', () => {
            const result = formatCurrency(1000000, { compact: true });
            expect(result).toContain('1');
        });
    });

    describe('slugify', () => {
        it('converts text to slug', () => {
            expect(slugify('Hello World')).toBe('hello-world');
        });

        it('removes special characters', () => {
            expect(slugify('Hello @ World!')).toBe('hello-world');
        });

        it('handles multiple spaces', () => {
            expect(slugify('Hello   World')).toBe('hello-world');
        });
    });

    describe('truncate', () => {
        it('truncates long text', () => {
            expect(truncate('Hello World', 8)).toBe('Hello...');
        });

        it('keeps short text unchanged', () => {
            expect(truncate('Hello', 10)).toBe('Hello');
        });
    });

    describe('capitalize', () => {
        it('capitalizes first letter', () => {
            expect(capitalize('hello')).toBe('Hello');
        });

        it('handles empty string', () => {
            expect(capitalize('')).toBe('');
        });
    });

    describe('isValidEmail', () => {
        it('validates correct emails', () => {
            expect(isValidEmail('test@example.com')).toBe(true);
            expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
        });

        it('rejects invalid emails', () => {
            expect(isValidEmail('invalid')).toBe(false);
            expect(isValidEmail('no@domain')).toBe(false);
            expect(isValidEmail('')).toBe(false);
        });
    });

    describe('isValidMalaysianPhone', () => {
        it('validates Malaysian phone numbers', () => {
            // Regex: ^(\+?60)?1[0-9]{8,9}$ (expects 1 after optional +60/60)
            expect(isValidMalaysianPhone('123456789')).toBe(true);    // 1 + 8 digits
            expect(isValidMalaysianPhone('1234567890')).toBe(true);   // 1 + 9 digits
            expect(isValidMalaysianPhone('60123456789')).toBe(true);  // 60 + 1 + 8 digits
            expect(isValidMalaysianPhone('+60123456789')).toBe(true); // +60 + 1 + 8 digits
        });

        it('rejects invalid phone numbers', () => {
            expect(isValidMalaysianPhone('12345')).toBe(false);
            expect(isValidMalaysianPhone('abc')).toBe(false);
            expect(isValidMalaysianPhone('0123456789')).toBe(false);  // starts with 0, not 1
        });
    });

    describe('isEmpty', () => {
        it('detects empty values', () => {
            expect(isEmpty('')).toBe(true);
            expect(isEmpty(null)).toBe(true);
            expect(isEmpty(undefined)).toBe(true);
            expect(isEmpty('   ')).toBe(true);
        });

        it('detects non-empty values', () => {
            expect(isEmpty('hello')).toBe(false);
            expect(isEmpty('0')).toBe(false);
        });
    });

    describe('generateId', () => {
        it('generates unique IDs', () => {
            const id1 = generateId();
            const id2 = generateId();
            expect(id1).not.toBe(id2);
        });

        it('respects custom length', () => {
            const id = generateId(10);
            expect(id.length).toBe(10);
        });
    });

    describe('generateShortCode', () => {
        it('generates codes', () => {
            const code = generateShortCode();
            expect(code.length).toBeGreaterThan(0);
        });

        it('generates alphanumeric codes', () => {
            const code = generateShortCode();
            expect(code).toMatch(/^[a-zA-Z0-9]+$/);
        });
    });

    describe('deepClone', () => {
        it('clones objects deeply', () => {
            const obj = { a: { b: 1 } };
            const clone = deepClone(obj);
            clone.a.b = 2;
            expect(obj.a.b).toBe(1);
        });
    });

    describe('groupBy', () => {
        it('groups array by key', () => {
            const arr = [
                { type: 'a', val: 1 },
                { type: 'b', val: 2 },
                { type: 'a', val: 3 },
            ];
            const result = groupBy(arr, 'type');
            expect(result.a.length).toBe(2);
            expect(result.b.length).toBe(1);
        });
    });

    describe('unique', () => {
        it('removes duplicates', () => {
            expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
        });
    });

    describe('chunk', () => {
        it('chunks array into smaller arrays', () => {
            expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
        });
    });

    describe('debounce', () => {
        it('debounces function calls', async () => {
            let count = 0;
            const fn = debounce(() => count++, 50);
            fn();
            fn();
            fn();
            expect(count).toBe(0);
            await new Promise(r => setTimeout(r, 100));
            expect(count).toBe(1);
        });
    });

    describe('throttle', () => {
        it('throttles function calls', async () => {
            let count = 0;
            const fn = throttle(() => count++, 50);
            fn();
            fn();
            fn();
            expect(count).toBe(1);
        });
    });
});
