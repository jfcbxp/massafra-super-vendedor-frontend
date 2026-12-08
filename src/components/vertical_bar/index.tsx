import { Text, TouchableOpacity, View, StyleProp, ViewStyle } from 'react-native';
import { VerticalBarStyles as styles } from './styles';
import { useContext } from 'react';
import { Context } from '../../context';
import { getVerticalBarHeight } from '../../utils/vertical-bar-height';

interface Properties {
    title: string;
    step: number;
    steps: number;
    selected: boolean;
}

type HeightValue = number | `${number}%` | string;

export function VerticalBar(properties: Properties) {
    const context = useContext(Context);
    const progress = getVerticalBarHeight(properties.step, properties.steps);
    let day = properties.title.slice(0, 2);
    if (day.startsWith('0')) {
        day = day.substring(1);
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => {
                    context.handleChangeDate(properties.title);
                }}
                style={[styles.bar, { height: progress }]}
                disabled={properties.selected}
                testID={`billing-bar-${day}`}
            >
                {properties.selected ? <View style={styles.selected} /> : undefined}
            </TouchableOpacity>
            <Text style={styles.title}>{day}</Text>
        </View>
    );
}
