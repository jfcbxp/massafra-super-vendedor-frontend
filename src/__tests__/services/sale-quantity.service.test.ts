import { describe, expect, it } from 'vitest';
import {
    adjustSaleQuantity,
    normalizeSaleQuantity,
    parseSaleQuantityInput,
} from '../../utils/sale-quantity';

describe('normalizeSaleQuantity', () => {
    it('rounds requested quantities up to a multiple of the sale lot', () => {
        expect(normalizeSaleQuantity(1, 1.68)).toBe(1.68);
        expect(normalizeSaleQuantity(2, 1.68)).toBe(3.36);
    });

    it('keeps exact multiples unchanged and avoids floating-point artifacts', () => {
        expect(normalizeSaleQuantity(3.36, 1.68)).toBe(3.36);
        expect(normalizeSaleQuantity(0.1 + 0.2)).toBe(0.3);
    });

    it('increments and decrements by sale lots', () => {
        expect(adjustSaleQuantity(1.68, 1, 1.68)).toBe(3.36);
        expect(adjustSaleQuantity(3.36, -1, 1.68)).toBe(1.68);
        expect(adjustSaleQuantity(1.68, -1, 1.68)).toBe(0);
    });

    it('uses the requested quantity when there is no positive sale lot', () => {
        expect(normalizeSaleQuantity(2)).toBe(2);
        expect(normalizeSaleQuantity(2, 0)).toBe(2);
    });

    it('returns zero for non-positive quantities', () => {
        expect(normalizeSaleQuantity(0, 1.68)).toBe(0);
        expect(normalizeSaleQuantity(-1, 1.68)).toBe(0);
    });

    it('parses localized decimal quantities and rejects invalid input', () => {
        expect(parseSaleQuantityInput('2,5')).toBe(2.5);
        expect(parseSaleQuantityInput('2')).toBe(2);
        expect(parseSaleQuantityInput('')).toBeUndefined();
        expect(parseSaleQuantityInput('1,2,3')).toBeUndefined();
    });
});
