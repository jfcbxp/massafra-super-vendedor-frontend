const decimalPlaces = (value: number): number => {
    const [coefficient, exponentText] = value.toString().toLowerCase().split('e');
    const exponent = exponentText ? Number(exponentText) : 0;
    const fractionLength = coefficient.split('.')[1]?.length ?? 0;
    return Math.max(0, fractionLength - exponent);
};

export const parseSaleQuantityInput = (input: string): number | undefined => {
    const value = input.trim().replace(',', '.');
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
        return undefined;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
};

export const normalizeSaleQuantity = (requested: number, lotSize?: number): number => {
    if (!Number.isFinite(requested) || requested <= 0) {
        return 0;
    }

    const validLotSize = typeof lotSize === 'number' && Number.isFinite(lotSize) && lotSize > 0;
    const precision = Math.min(8, Math.max(decimalPlaces(requested), decimalPlaces(validLotSize ? lotSize : 0)));
    const scale = 10 ** precision;
    const requestedUnits = Math.round(requested * scale);

    if (!validLotSize) {
        return Number((requestedUnits / scale).toFixed(precision));
    }

    const lotUnits = Math.round(lotSize * scale);
    if (lotUnits <= 0) {
        return Number((requestedUnits / scale).toFixed(precision));
    }

    const lotCount = Math.ceil(requestedUnits / lotUnits);
    return Number(((lotCount * lotUnits) / scale).toFixed(precision));
};

export const adjustSaleQuantity = (current: number, direction: number, lotSize?: number): number => {
    const step = typeof lotSize === 'number' && Number.isFinite(lotSize) && lotSize > 0 ? lotSize : 1;
    return normalizeSaleQuantity(current + direction * step, lotSize);
};
