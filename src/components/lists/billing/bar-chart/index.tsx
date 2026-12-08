import { FlatList, ListRenderItem } from 'react-native';
import { BarChartItem } from './item';
import { BillingProgress } from '../../../../models/billing.progress.model';

interface Properties {
    data?: BillingProgress[];
}

export function BarChart(properties: Properties) {
    const maxTotal =
        properties.data?.reduce((max, item) => (Number.isFinite(item.total) ? Math.max(max, item.total) : max), 0) ??
        0;
    const renderItem: ListRenderItem<BillingProgress> = ({ item }) => (
        <BarChartItem data={item} maxTotal={maxTotal} />
    );
    return <FlatList data={properties.data} renderItem={renderItem} horizontal={true} />;
}
