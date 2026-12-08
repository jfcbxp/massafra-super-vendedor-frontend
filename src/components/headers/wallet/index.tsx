import { View, Text, Pressable } from 'react-native';
import { WalletHeaderStyles as styles } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationParams } from '../../../types/navigation.params';
import { colors } from '../../../theme/colors';

interface Properties {
    total: number;
    actives: number;
    preInactives: number;
    inactives: number;
}

export function WalletHeader(properties: Properties) {
    const navigation = useNavigation<NavigationParams>();

    return (
        <View style={styles.container}>
            <View style={styles.head}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Voltar ao início"
                    style={styles.backButton}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Icon name="arrow-back" color={colors.surface} size={24} />
                </Pressable>
                <View style={styles.titleGroup}>
                    <Text style={styles.title}>Carteira de clientes</Text>
                    <Text style={styles.subtitle}>Acompanhe seus relacionamentos</Text>
                </View>
            </View>
            <View style={styles.statsGrid}>
                {[
                    { label: 'Na carteira', value: properties.total },
                    { label: 'Ativos', value: properties.actives },
                    { label: 'Próximos de inatividade', value: properties.preInactives },
                    { label: 'Inativos', value: properties.inactives },
                ].map((stat) => (
                    <View key={stat.label} style={styles.statCard}>
                        <Text style={styles.statValue}>{stat.value}</Text>
                        <Text style={styles.statLabel}>{stat.label}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}
