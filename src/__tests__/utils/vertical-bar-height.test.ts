import { getVerticalBarHeight } from '../../utils/vertical-bar-height';

describe('getVerticalBarHeight', () => {
    it('scales values within the configured range', () => {
        expect(getVerticalBarHeight(5, 10)).toBe(50);
    });

    it('caps values at the chart maximum', () => {
        expect(getVerticalBarHeight(15, 10)).toBe(100);
    });

    it('returns zero for invalid ranges and negative values', () => {
        expect(getVerticalBarHeight(5, 0)).toBe(0);
        expect(getVerticalBarHeight(-1, 10)).toBe(0);
    });
});
