import { View, Text } from 'react-native';
import { Wallet } from '../../../../models/wallet.model';
import { shorten } from '../../../../services/shorten.service';
import { IconsStyles } from '../../../icons/styles';
import { ContactIcons } from '../../../icons';
import { ItemsStyles as styles } from '../../items/styles';
import { colors } from '../../../../theme/colors';
import { spacing } from '../../../../theme/tokens';

export function WalletItem({ data }: { data: Wallet }) {
    const statusColor =
        data.situacao === 'Ativo'
            ? colors.success
            : data.situacao === 'Próximo de inatividade'
              ? colors.brandOrange
              : colors.danger;

    return (
        <View style={styles.container} testID="wallet-item">
            <View style={styles.top}>
                <View style={{ flexDirection: 'row', gap: spacing.xs }}>
                    <Text style={styles.code}>{data.id}</Text>
                    <View
                        style={[
                            styles.box,
                            {
                                backgroundColor: statusColor,
                            },
                        ]}
                    >
                        <Text style={[styles.costumer, { color: 'white' }]}>{data.situacao}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.bottom}>
                <View style={styles.details}>
                    <Text style={styles.costumer}>{shorten(data.nomeCliente)}</Text>
                    {data.nascimento ? <Text style={styles.costumer}>Nascimento: {data.nascimento}</Text> : undefined}
                    {data.ultimaCompra ? (
                        <Text style={styles.costumer}>Última compra: {data.ultimaCompra}</Text>
                    ) : undefined}
                </View>
                <View style={IconsStyles.icons} testID="wallet-contact-actions">
                    {data.telefone ? <ContactIcons phone={data.telefone} costumer={data.nomeCliente} /> : undefined}
                </View>
            </View>
        </View>
    );
}
