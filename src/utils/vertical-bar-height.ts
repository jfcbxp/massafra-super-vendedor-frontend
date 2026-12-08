export function getVerticalBarHeight(step: number, steps: number): number {
    if (!Number.isFinite(step) || !Number.isFinite(steps) || steps <= 0) {
        return 0;
    }

    return Math.min(100, Math.max(0, (step * 100) / steps));
}
