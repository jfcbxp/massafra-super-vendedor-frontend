import { Text, View } from 'react-native';
import { ProgressBarStyles as styles } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

interface Properties {
    title: string;
    step: number;
    steps: number;
    period?: string;
    type: 'number' | 'money' | 'date';
}

export function ProgressBar(properties: Properties) {
    if (!properties) {
        properties = {
            title: '',
            step: 0,
            steps: 0,
            period: 'nada consta',
            type: 'number',
        };
    }
    const progressValue =
        properties.steps > 0 ? Math.min(100, Math.max(0, (properties.step * 100) / properties.steps)) : 0;
    const progress = `${progressValue}%` as `${number}%`;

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

    let moneyStep = checkZeros(properties.step.toLocaleString('pt-BR'));
    let moneySteps = checkZeros(properties.steps.toLocaleString('pt-BR'));

    return (
        <View style={styles.container}>
            <View style={styles.icon}>
                {properties.step >= properties.steps ? (
                    <Icon name="check-circle" color={colors.success} size={24} />
                ) : (
                    <Icon name="radio-button-unchecked" color={colors.textSecondary} size={24} />
                )}
            </View>
            <View style={styles.bar}>
                <View style={styles.titles}>
                    <Text style={styles.title}>{properties.title}</Text>
                    {properties.type == 'money' || properties.type == 'date' ? (
                        <Text style={styles.subTitle}>
                            {properties.type == 'money' ? `R$ ${moneyStep} / R$ ${moneySteps}` : undefined}
                            {properties.type == 'date' ? `${properties.period}` : undefined}
                        </Text>
                    ) : (
                        <Text style={styles.subTitle}>
                            {properties.step.toLocaleString('pt-BR')} /{' '}
                            {properties.steps.toLocaleString('pt-BR')}
                        </Text>
                    )}
                </View>
                <View style={styles.progressBar}>
                    <View
                        style={{
                            width: '100%',
                            height: 8,
                            backgroundColor: colors.progressTrack,
                            borderRadius: 4,
                            overflow: 'hidden',
                        }}
                    >
                        <View
                            style={{
                                width: progress,
                                height: 8,
                                backgroundColor: colors.primary,
                                borderRadius: 4,
                            }}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
}
