import { VerticalBar } from '../../../../vertical_bar';
import { BillingProgress } from '../../../../../models/billing.progress.model';

interface BarChartItemProps {
    data: BillingProgress | null;
}

export function BarChartItem({ data }: BarChartItemProps) {
    return (
        <VerticalBar
            title={data?.periodo || ''}
            step={data?.total || 0}
            steps={data?.steps || 10}
            selected={data?.selected || false}
        />
    );
}
