import { View, Text } from 'react-native';
import { Divider } from '../../divider';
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
                <Icon
                    name="chevron-left"
                    color="white"
                    size={48}
                    onPress={() => {
                        navigation.navigate('Home');
                    }}
                />
                <Text style={styles.title}>Carteira de Clientes</Text>
            </View>
            <View style={styles.field}>
                <View style={{ justifyContent: 'space-around' }}>
                    <Text style={styles.text}>Clientes na carteira</Text>
                    <Text style={[styles.text, { fontSize: 20 }]}>{properties.total}</Text>
                </View>
                <View style={{ justifyContent: 'space-around' }}>
                    <Text style={styles.text}>Ativos</Text>
                    <Text style={[styles.text, { fontSize: 20 }]}>{properties.actives}</Text>
                </View>
            </View>
            <Divider />
            <View style={styles.field}>
                <View style={{ justifyContent: 'space-around' }}>
                    <Text style={styles.text}>Próximos de inatividade</Text>
                    <Text style={[styles.text, { fontSize: 20 }]}>{properties.preInactives}</Text>
                </View>
                <View style={{ justifyContent: 'space-around' }}>
                    <Text style={styles.text}>Inativos</Text>
                    <Text style={[styles.text, { fontSize: 20 }]}>{properties.inactives}</Text>
                </View>
            </View>
        </View>
    );
}

interface Properties2 {
    status: number;
}

function WalletHeader_(properties: Properties2) {
    return properties.status >= 0 ? (
        <Icon name="arrow-upward" color={colors.success} size={18} />
    ) : (
        <Icon name="arrow-downward" color={colors.danger} size={18} />
    );
}
