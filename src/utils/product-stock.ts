export function isStockUnavailable(stock?: number): boolean {
    return typeof stock !== 'number' || !Number.isFinite(stock) || stock <= 0;
}
