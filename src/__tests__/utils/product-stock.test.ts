import { isStockUnavailable } from '../../utils/product-stock';

describe('isStockUnavailable', () => {
    it.each([undefined, 0, -1])('marks stock %s as unavailable', (stock) => {
        expect(isStockUnavailable(stock)).toBe(true);
    });

    it('keeps positive stock available', () => {
        expect(isStockUnavailable(0.01)).toBe(false);
    });
});
