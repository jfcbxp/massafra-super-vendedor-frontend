import { VerticalBar } from '../../../../vertical_bar';
import { BillingProgress } from '../../../../../models/billing.progress.model';

interface BarChartItemProps {
    data: BillingProgress | null;
    maxTotal: number;
}

export function BarChartItem({ data, maxTotal }: BarChartItemProps) {
    return (
        <VerticalBar
            title={data?.periodo || ''}
            step={data?.total || 0}
            steps={maxTotal}
            selected={data?.selected || false}
        />
    );
}
