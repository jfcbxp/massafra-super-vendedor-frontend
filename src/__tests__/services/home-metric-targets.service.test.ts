import { describe, expect, it } from 'vitest';
import { getHomeMetricTargets } from '../../utils/home-metric-targets';

describe('getHomeMetricTargets', () => {
    it('returns Massafra targets for company 01', () => {
        expect(getHomeMetricTargets('01')).toEqual({
            quantityItems: 1400,
            quantitySales: 450,
            averageTicket: 500,
        });
    });

    it('returns Design targets for company 08, trimming whitespace', () => {
        expect(getHomeMetricTargets(' 08 ')).toEqual({
            quantityItems: 100,
            quantitySales: 50,
            averageTicket: 500,
        });
    });

    it('returns no targets for an unsupported company', () => {
        expect(getHomeMetricTargets('99')).toBeUndefined();
    });
});
