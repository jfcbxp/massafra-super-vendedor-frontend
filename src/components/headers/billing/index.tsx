import { View, Text, Pressable } from 'react-native';
import { BillingHeaderStyles as styles } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { BarChart } from '../../lists/billing/bar-chart';
import { useNavigation } from '@react-navigation/native';
import { NavigationParams } from '../../../types/navigation.params';
import { BillingProgress } from '../../../models/billing.progress.model';

interface Properties {
    data?: BillingProgress[];
}

export function BillingHeader(properties: Properties) {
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
                    <Icon name="arrow-back" color="white" size={24} />
                </Pressable>
                <View style={styles.titleGroup}>
                    <Text style={styles.title} testID="billing-title">Faturamento</Text>
                    <Text style={styles.subtitle}>Acompanhe seu desempenho diário</Text>
                </View>
            </View>
            <BarChart data={properties.data} />
        </View>
    );
}
