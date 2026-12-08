import { View, Text } from 'react-native';
import { BillingItemStyles as styles } from './styles';
import { BillingModel } from '../../../../models/billing.model';
import { colors } from '../../../../theme/colors';

export function BillingItem({ data }: { data: BillingModel }) {
    const checkZeros = (currency: string) => {
        if (!currency.includes(',')) {
            currency = `${currency},00`;
        } else {
            if (currency.split(',')[1].length < 2) {
                currency = `${currency}0`;
            }
        }
        return currency;
    };

    let total = checkZeros(data.total.toLocaleString('pt-BR'));
    let valorNCC = checkZeros(data.valorNCC.toLocaleString('pt-BR'));
    let total_valorNCC = checkZeros((data.total - data.valorNCC).toLocaleString('pt-BR'));

    return (
        <View style={styles.container} testID="billing-item">
            <View style={styles.top}>
                <Text style={styles.code}>{data.id}</Text>
                <View
                    style={[styles.box, { backgroundColor: colors.success }]}
                    testID="billing-item-type"
                >
                    <Text style={[styles.costumer, { color: 'white' }]}>{data.tipoOrcamento}</Text>
                </View>
            </View>
            <View style={styles.details}>
                <Text style={styles.costumerName}>{data.nomeCliente}</Text>
                <View style={styles.amounts} testID="billing-item-amounts">
                    <Text style={[styles.code, { color: colors.success }]}>R$ {total}</Text>
                    {data.valorNCC > 0 ? (
                        <>
                            <Text style={[styles.code, { color: colors.danger }]}>
                                R$ {valorNCC}
                            </Text>
                            <Text style={styles.code}>R$ {total_valorNCC}</Text>
                        </>
                    ) : undefined}
                </View>
            </View>
        </View>
    );
}
